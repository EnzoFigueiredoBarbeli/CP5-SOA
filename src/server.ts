import app from "./app";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🏨 SisHotel API rodando em http://localhost:${PORT}`);
  console.log(`📚 Swagger disponível em http://localhost:${PORT}/api-docs`);
  console.log(`❤️  Health check em http://localhost:${PORT}/health`);
});
