"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RankingService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const pg_1 = require("pg");
const adapter_pg_1 = require("@prisma/adapter-pg");
let RankingService = class RankingService {
    pool = new pg_1.Pool({ connectionString: process.env.DATABASE_URL });
    adapter = new adapter_pg_1.PrismaPg(this.pool);
    prisma = new client_1.PrismaClient({ adapter: this.adapter });
    async getLatestRankings() {
        const latestDateData = await this.prisma.momentum_rankings.findFirst({
            orderBy: {
                date: "desc",
            },
            select: {
                date: true,
            },
        });
        if (!latestDateData)
            return [];
        const data = await this.prisma.momentum_rankings.findMany({
            where: { date: latestDateData.date },
            orderBy: { rank: "asc" },
        });
        return data.map((item) => ({
            ...item,
            price: Number(item.price),
            total_score: Number(item.total_score),
        }));
    }
};
exports.RankingService = RankingService;
exports.RankingService = RankingService = __decorate([
    (0, common_1.Injectable)()
], RankingService);
//# sourceMappingURL=ranking.service.js.map