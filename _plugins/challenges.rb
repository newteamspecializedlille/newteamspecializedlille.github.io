# frozen_string_literal: true

# Classements « challenge route » et « challenge boue » calculés au build à partir de _data/team.json.
#
# Expose, pour chaque saison, site.data["challenge<année>"] et site.data["boue<année>"] avec la même forme que
# les anciens fichiers _data/challenge*.json / boue*.json (point_*, challenge_year, update_date, challenge) :
# les gabarits (challenge.html, rider.html) et les pages `data_file:` n'ont pas à changer.
#
# - challenge route  = résultats `road` de la saison (année civile)
# - challenge boue   = résultats `cx` + `vtt` de la saison (année + 1 dès août)
# - statistiques route : site.data["stats_route<année>"] / ["stats_boue<année>"] (places 1 à 10 par coureur actif)
# - barèmes et points d'un abandon (« abandon » : à partir de quelle saison, combien de points) : _data/challenge_rules.json
module Challenges
  FRENCH_MONTHS = %w[janvier février mars avril mai juin juillet août septembre octobre novembre décembre].freeze
  DISCIPLINES = { "challenge" => %w[road], "boue" => %w[cx vtt] }.freeze

  module_function

  # Places prises en compte pour départager deux coureurs à égalité de points (1re, 2e, 3e…).
  TIEBREAK_PLACES = 200

  # Points d'un résultat : barème de la place + participation ; un abandon vaut 0, ou les points d'abandon à partir de la saison fixée dans les règles.
  def points_for(result, scale, abandon_points)
    return abandon_points if result["status"]

    rank = result["rank"]
    return 0 unless rank.is_a?(Integer)

    base = if rank == 1 then scale["point_win"]
           elsif rank <= 5 then scale["point_top5"]
           elsif rank <= 10 then scale["point_top10"]
           elsif rank <= 15 then scale["point_top15"] || 0
           else 0
           end
    base + scale["point_participation"]
  end

  # Points d'un abandon pour une saison : « abandon.points » si la saison >= « abandon.from_season », sinon 0 (anciens challenges).
  def abandon_points_for(rules, season)
    rule = rules["abandon"] || {}
    from = rule["from_season"]
    from && season.to_i >= from.to_i ? rule["points"].to_i : 0
  end

  def seasons_in_data(members, disciplines)
    members.flat_map { |m| disciplines.flat_map { |d| (m[d] || {}).keys } }.uniq
  end

  # Saisons à construire : celles du fichier de règles + les saisons plus récentes présentes dans les données (barème « default »).
  def seasons_to_build(rules_for_kind, members, disciplines)
    explicit = rules_for_kind.keys.reject { |k| k == "default" }
    latest = explicit.map(&:to_i).max || 0
    newer = seasons_in_data(members, disciplines).select { |y| y.to_i > latest }
    (explicit + newer).uniq.sort
  end

  def last_result_date(members, disciplines, season)
    dates = members.flat_map { |m| disciplines.flat_map { |d| ((m[d] || {})[season] || []).map { |r| r["date"] } } }
    dates.max
  end

  def french_date(iso)
    return nil unless iso

    year, month, day = iso.split("-").map(&:to_i)
    "#{day} #{FRENCH_MONTHS[month - 1]} #{year}"
  end

  def build(kind, season, members, scale, abandon_points)
    disciplines = DISCIPLINES.fetch(kind)
    # Égalité de points : départage par le nombre de 1res places, puis de 2es, de 3es, etc. ; ensuite par le nom.
    totals = members.map do |member|
      results = disciplines.flat_map { |d| (member[d] || {})[season] || [] }
      places = Array.new(TIEBREAK_PLACES, 0)
      results.each do |r|
        rank = r["rank"]
        places[rank - 1] += 1 if rank.is_a?(Integer) && rank.between?(1, TIEBREAK_PLACES)
      end
      [member["name"], results.sum { |r| points_for(r, scale, abandon_points) }, places]
    end
    ranking = totals.sort_by { |name, points, places| [-points, *places.map { |n| -n }, name] }
                    .map { |name, points, _| [name, points] }.to_h
    scale.merge(
      "update_date" => french_date(last_result_date(members, disciplines, season)),
      "update_iso" => last_result_date(members, disciplines, season).to_s,
      "challenge_year" => season,
      "challenge" => ranking
    )
  end

  # Statistiques d'une saison (courses, places 1 à 10, points du challenge) pour le type "challenge" (route) ou "boue" (cx + vtt).
  # Seuls les membres actifs sont comptés.
  def season_stats(kind, season, members, scale, abandon_points)
    disciplines = DISCIPLINES.fetch(kind)
    riders = members.select { |m| m["active"] != false }.map do |m|
      races = disciplines.flat_map { |d| (m[d] || {})[season] || [] }
      {
        "name" => m["name"],
        "races" => races.size,
        "places" => (1..10).map { |place| races.count { |r| r["rank"] == place } },
        "challenge_points" => races.sum { |r| points_for(r, scale, abandon_points) }
      }
    end
    riders.sort_by! { |r| [-r["places"].sum, r["name"]] }
    place_counts = (0..9).map { |i| riders.sum { |r| r["places"][i] } }
    # Nombre de courses distinctes de la saison (une course = discipline + date + nom, toutes catégories confondues)
    events = members.flat_map do |m|
      disciplines.flat_map { |d| ((m[d] || {})[season] || []).map { |r| [d, r["date"], r["raceName"].to_s.strip.upcase] } }
    end.uniq.size
    {
      "year" => season.to_i,
      "kind" => kind == "boue" ? "boue" : "route",
      "update_iso" => last_result_date(members, disciplines, season).to_s,
      "place_labels" => (1..10).to_a,
      "summary" => {
        "riders" => riders.size,
        "races" => riders.sum { |r| r["races"] },
        "events" => events,
        "top_10_finishes" => place_counts.sum,
        "place_counts" => place_counts,
        "challenge_points" => riders.sum { |r| r["challenge_points"] }
      },
      "riders" => riders
    }
  end

  def generate(site)
    team = site.data["team"]
    rules = site.data["challenge_rules"]
    return unless team && rules

    members = team["team_members"]
    DISCIPLINES.each_key do |kind|
      rules_for_kind = rules[kind] || {}
      seasons_to_build(rules_for_kind, members, DISCIPLINES[kind]).each do |season|
        scale = rules_for_kind[season] || rules_for_kind["default"]
        next unless scale

        abandon_points = abandon_points_for(rules, season)

        site.data["#{kind}#{season}"] = build(kind, season, members, scale, abandon_points)
        stats_kind = kind == "boue" ? "boue" : "route"
        site.data["stats_#{stats_kind}#{season}"] = season_stats(kind, season, members, scale, abandon_points)
      end
    end
    # clés triées comme le chargement de _data/ (la page coureur parcourt site.data : boue avant challenge)
    site.data.replace(site.data.sort_by { |key, _| key }.to_h)
  end
end

Jekyll::Hooks.register :site, :post_read do |site|
  Challenges.generate(site)
end
