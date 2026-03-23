import { Module } from "@nestjs/common";
import { RankingModule } from "./ranking/ranking.module";
import { CanaryModule } from "./canary/canary.module";
import { AppService } from "./app.service";
import { AppController } from "./app.controller";

@Module({
  imports: [RankingModule, CanaryModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
