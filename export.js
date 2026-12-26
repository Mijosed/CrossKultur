import { PrismaClient } from '@prisma/client';
import { writeFileSync } from 'fs';
import { utils, write } from 'xlsx';

const prisma = new PrismaClient();

async function exportCreators() {
  // 🔍 Remplace "User" par le nom de ton modèle Prisma
  const data = await prisma.winterCupRegistration.findMany({
    where: { type: 'subscriber' },
  });

  if (data.length === 0) {
    console.log('Aucune donnée trouvée avec type = "subscriber".');
    return;
  }

  const worksheet = utils.json_to_sheet(data);
  const workbook = utils.book_new();
  utils.book_append_sheet(workbook, worksheet, "Subscribers");

  writeFileSync("export_s.xlsx", write(workbook, { type: "buffer", bookType: "xlsx" }));
  console.log("✅ Export terminé : export_s.xlsx (abonnés uniquement)");
}

exportCreators().finally(() => prisma.$disconnect());
