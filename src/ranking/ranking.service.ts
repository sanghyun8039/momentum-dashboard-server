import { Injectable } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";

@Injectable()
export class RankingService {
  private pool = new Pool({ connectionString: process.env.DATABASE_URL });
  private adapter = new PrismaPg(this.pool);
  private prisma = new PrismaClient({ adapter: this.adapter });

  async getLatestRankings() {
    const latestDateData = await this.prisma.momentum_rankings.findFirst({
      orderBy: {
        date: "desc",
      },
      select: {
        date: true,
      },
    });

    if (!latestDateData) return [];
    const data = await this.prisma.momentum_rankings.findMany({
      where: { date: latestDateData.date },
      orderBy: { rank: "asc" },
    });

    return data.map((item: any) => ({
      ...item,
      price: Number(item.price),
      total_score: Number(item.total_score),
      score_1m: Number(item.score_1m),
      score_3m: Number(item.score_3m),
      score_6m: Number(item.score_6m),
      score_12m: Number(item.score_12m),
    }));
  }

  async getHistory(days: number = 90, limit: number = 10) {
    const latestDateData = await this.prisma.momentum_rankings.findFirst({
      orderBy: { date: "desc" },
      select: { date: true },
    });
    if (!latestDateData) return { symbols: [], data: [] };

    const latestDate = latestDateData.date;

    const topSymbols = await this.prisma.momentum_rankings.findMany({
      where: { date: latestDate },
      orderBy: { rank: "asc" },
      take: limit,
      select: { symbol: true },
    });
    const symbols = topSymbols.map((s: any) => s.symbol);

    const cutoffDate = new Date(latestDate);
    cutoffDate.setDate(cutoffDate.getDate() - days);

    const rows = await this.prisma.momentum_rankings.findMany({
      where: {
        symbol: { in: symbols },
        date: { gte: cutoffDate },
      },
      orderBy: { date: "asc" },
      select: { date: true, symbol: true, rank: true },
    });

    const dateMap = new Map<string, Record<string, number | string>>();
    for (const row of rows) {
      const dateStr = (row.date as Date).toISOString().split("T")[0];
      if (!dateMap.has(dateStr)) dateMap.set(dateStr, { date: dateStr });
      if (row.rank !== null) {
        dateMap.get(dateStr)![row.symbol] = row.rank;
      }
    }

    return {
      symbols,
      data: Array.from(dateMap.values()),
    };
  }

  async getSymbolLatest(symbol: string) {
    const row = await this.prisma.momentum_rankings.findFirst({
      where: { symbol },
      orderBy: { date: "desc" },
    });
    if (!row) return null;

    return {
      date: (row.date as Date).toISOString().split("T")[0],
      rank: row.rank,
      total_score: Number(row.total_score),
      score_1m: Number(row.score_1m),
      score_3m: Number(row.score_3m),
      score_6m: Number(row.score_6m),
      score_12m: Number(row.score_12m),
    };
  }
}
