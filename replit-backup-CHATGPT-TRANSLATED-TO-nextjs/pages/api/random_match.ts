import { NextApiRequest, NextApiResponse } from "next";
const demoRandomMatch = (puuid) => ({
  match_id: "demo-match-" + Math.floor(Math.random()*99999),
  puuid: puuid || "random",
  champion_name: ["Aatrox","Ahri","Vayne","Zed"][Math.floor(Math.random()*4)],
  win: Math.random() > 0.5,
  total_gold: Math.floor(8000 + Math.random()*8000)
});
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { puuid } = req.query;
  res.status(200).json(demoRandomMatch(puuid));
}
