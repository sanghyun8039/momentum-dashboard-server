import "dotenv/config";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function bootstrap() {
  // 1. AppModule을 불러와서 앱을 만듭니다.
  const app = await NestFactory.create(AppModule);

  // 2. CORS 허용
  app.enableCors({
    origin: ['http://120.142.101.230:3000', 'http://localhost:3000'],
    credentials: true,
  });

  // 3. 0.0.0.0으로 열기 (PM2에서 PORT env로 포트 지정 가능)
  const port = process.env.PORT ?? 3000;
  await app.listen(port, "0.0.0.0");
  console.log(`Application is running on: http://localhost:${port}`);
}
bootstrap();
