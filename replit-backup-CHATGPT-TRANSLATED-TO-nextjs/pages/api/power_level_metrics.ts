import { NextApiRequest, NextApiResponse } from "next";

// Simple demo metrics per puuid
const demoMetrics = (puuid) => ([{
  match_id: "demo-"+(puuid||"random")+ "-" + Date.now(),
  puuid,
  champion_name: "Aatrox",
  role_position: "TOP",
  champ_level: 18,
  game_minutes: 34.25,
  win: true,
  kills: 9, deaths: 3, assists: 7, kda: (9+7)/3,
  total_damage_dealt: 34567,
  total_gold: 14345,
  cs_count: 234,
  vision_score: 23,
  wards_placed: 9,
  dragons_killed: 2,
  barons_killed: 0,
  double_kills: 2,
  penta_kills: 0
}]);

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const puuid = req.query.puuid;
  res.status(200).json(demoMetrics(puuid));
}
