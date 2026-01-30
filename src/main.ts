import "dotenv/config";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function bootstrap() {
  // 1. AppModule을 불러와서 앱을 만듭니다.
  const app = await NestFactory.create(AppModule);

  // 2. CORS 허용 (Flutter Web 연동을 위해 필수 ⭐)
  // 이걸 안 하면 브라우저가 "보안상 위험해!" 라며 접속을 차단합니다.
  app.enableCors({
    origin: true,
    credentials: true,
  });

  // 2. 0.0.0.0으로 열기
  await app.listen(3000, "0.0.0.0");
  console.log(`Application is running on: http://localhost:3000`);
}
bootstrap();
