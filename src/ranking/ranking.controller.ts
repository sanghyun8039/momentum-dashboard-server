import { Controller, Get, Param, Query } from "@nestjs/common";
import { RankingService } from "./ranking.service";

@Controller("ranking")
export class RankingController {
  constructor(private readonly rankingService: RankingService) {}

  @Get("latest")
  async getLatestRankings() {
    return this.rankingService.getLatestRankings();
  }

  @Get("history")
  async getHistory(
    @Query("days") days: string = "90",
    @Query("limit") limit: string = "10",
  ) {
    return this.rankingService.getHistory(parseInt(days, 10), parseInt(limit, 10));
  }

  @Get("symbol/:symbol/latest")
  async getSymbolLatest(@Param("symbol") symbol: string) {
    return this.rankingService.getSymbolLatest(symbol);
  }
}
