// 已核对的替代来源按原网址匹配，编辑更新来源后自动使用新网址。
const replacements: Record<string, { url: string; label: string }> = {
  "https://www.pna.gov.ph/articles/1270499": {
    url: "https://pia.gov.ph/press-release/nacc-calls-for-total-ban-of-facebook-groups-used-for-online-child-trafficking-exploitation-illegal-adoption/",
    label: "菲律宾新闻署刊载的主管机关声明",
  },
  "https://www.pna.gov.ph/articles/1270325": {
    url: "https://balita.mb.com.ph/2026/03/04/jam-magno-cherry-white-at-iba-pang-influencers-kakasuhan-dahil-sa-pagsuporta-ng-online-sugal/",
    label: "同场发布会报道（菲律宾语）",
  },
  "https://www.bundeskartellamt.de/SharedDocs/Meldung/EN/Pressemitteilungen/2026/26_02_05_Amazon.html?nn=48916": {
    url: "https://www.bundesnetzagentur.de/EN/Areas/Digitalisation/P2B/start.html?r=1",
    label: "德国联邦网络局案件说明",
  },
};

export function alternativeSource(url: string | null | undefined) {
  return url ? replacements[url] : undefined;
}
