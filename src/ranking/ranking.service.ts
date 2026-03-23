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
}
