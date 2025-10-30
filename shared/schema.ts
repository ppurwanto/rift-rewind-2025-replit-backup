import { sql } from "drizzle-orm";
import { pgTable, text, varchar, doublePrecision, integer, smallint, boolean, numeric } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const leagueUsers = pgTable("league_users", {
  id: integer("id").primaryKey(),
  puuid: text("puuid").notNull().unique(),
  gameName: text("game_name").notNull(),
  tagLine: text("tag_line").notNull(),
  powerLevel: doublePrecision("power_level").notNull().default(0),
  tier: text("tier"),
});

export type LeagueUser = typeof leagueUsers.$inferSelect;

export const powerLevelMetrics = pgTable("power_level_metrics", {
  matchId: text("match_id").notNull(),
  puuid: text("puuid").notNull(),
  
  championName: text("champion_name").notNull(),
  rolePosition: text("role_position").notNull(),
  champLevel: smallint("champ_level").notNull(),
  
  gameDuration: integer("game_duration").notNull(),
  gameMinutes: numeric("game_minutes"),
  win: boolean("win").notNull(),
  
  kills: integer("kills").notNull(),
  deaths: integer("deaths").notNull(),
  assists: integer("assists").notNull(),
  kda: numeric("kda"),
  
  totalDamageDealt: integer("total_damage_dealt").notNull(),
  totalDamageTaken: integer("total_damage_taken").notNull(),
  damagePerMinute: numeric("damage_per_minute"),
  teamDamagePercentage: numeric("team_damage_percentage"),
  damageTakenOnTeamPercentage: numeric("damage_taken_on_team_percentage"),
  
  totalGold: integer("total_gold"),
  goldPerMinute: numeric("gold_per_minute"),
  csCount: integer("cs_count"),
  csPerMinute: numeric("cs_per_minute"),
  
  visionScore: numeric("vision_score"),
  wardsPlaced: integer("wards_placed"),
  wardsDestroyed: integer("wards_destroyed"),
  visionScorePerMinute: numeric("vision_score_per_minute"),
  
  dragonsKilled: smallint("dragons_killed"),
  baronsKilled: smallint("barons_killed"),
  heraldsKilled: smallint("heralds_killed"),
  turretsDestroyed: smallint("turrets_destroyed"),
  turretPlatesTaken: smallint("turret_plates_taken"),
  
  skillshotsHit: integer("skillshots_hit"),
  skillshotAccuracy: numeric("skillshot_accuracy"),
  skillshotsDodged: integer("skillshots_dodged"),
  immobilizeAndKill: integer("immobilize_and_kill"),
  
  soloKills: integer("solo_kills"),
  outnumberedKills: integer("outnumbered_kills"),
  doubleKills: integer("double_kills"),
  tripleKills: integer("triple_kills"),
  quadraKills: integer("quadra_kills"),
  pentaKills: integer("penta_kills"),
  killingSprees: integer("killing_sprees"),
  largestKillingSpree: integer("largest_killing_spree"),
  firstBloodTaken: boolean("first_blood_taken"),
  firstBloodAssist: boolean("first_blood_assist"),
  
  killParticipation: numeric("kill_participation"),
  fullTeamTakedowns: integer("full_team_takedowns"),
  saveAllyFromDeath: integer("save_ally_from_death"),
  pickKillWithAlly: integer("pick_kill_with_ally"),
  killAfterHidden: integer("kill_after_hidden"),
  
  longestTimeLiving: integer("longest_time_living"),
  timeSpentDead: integer("time_spent_dead"),
  survivedThreeImmobilizes: integer("survived_three_immobilizes"),
  deathsByEnemyChamps: integer("deaths_by_enemy_champs"),
  
  timeCcingOthers: integer("time_ccing_others"),
  enemyImmobilizations: integer("enemy_immobilizations"),
  
  legendaryItemsCount: smallint("legendary_items_count"),
  maxLevelLead: smallint("max_level_lead"),
  takedownsFirst10min: integer("takedowns_first_10min"),
  
  flawlessAces: integer("flawless_aces"),
  perfectGame: boolean("perfect_game"),
});

export type PowerLevelMetrics = typeof powerLevelMetrics.$inferSelect;

export const powerLevels = pgTable("power_levels", {
  matchId: text("match_id").notNull(),
  puuid: text("puuid").notNull(),
  
  combat: integer("combat").notNull(),
  objectives: integer("objectives").notNull(),
  vision: integer("vision").notNull(),
  economy: integer("economy").notNull(),
  clutch: integer("clutch").notNull(),
  
  total: integer("total").notNull(),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export type PowerLevel = typeof powerLevels.$inferSelect;
