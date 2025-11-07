import { NextApiRequest, NextApiResponse } from "next";

// Simple in-memory users (seeded from client demo)
let users = [
  { id:1, puuid:"puuid-1", game_name:"AceSkewer", tag_line:"NA1", power_level:7240, favorite_champion:"Aatrox" },
  { id:2, puuid:"puuid-2", game_name:"BlueNova", tag_line:"EUW", power_level:6920, favorite_champion:"Ahri" },
  { id:3, puuid:"puuid-3", game_name:"CherryPick", tag_line:"KR", power_level:6500, favorite_champion:"Yasuo" },
  { id:4, puuid:"puuid-4", game_name:"DuskRider", tag_line:"NA1", power_level:6010, favorite_champion:"Vayne" },
  { id:5, puuid:"puuid-5", game_name:"EchoFox", tag_line:"BR", power_level:5581, favorite_champion:"Zed" },
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    res.status(200).json(users);
  } else if (req.method === "POST") {
    const body = req.body;
    const id = users.length + 1;
    const user = { id, ...body };
    users.push(user);
    res.status(201).json(user);
  } else {
    res.setHeader("Allow", ["GET","POST"]);
    res.status(405).end("Method Not Allowed");
  }
}
