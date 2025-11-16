-- CreateTable
CREATE TABLE "YellowBook" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "author" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "category" TEXT NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "imageUrl" TEXT,
    "description" TEXT NOT NULL,
    "lat" DOUBLE PRECISION NOT NULL,
    "lng" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "YellowBook_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "YellowBook_category_idx" ON "YellowBook"("category");

-- CreateIndex
CREATE INDEX "YellowBook_author_idx" ON "YellowBook"("author");

-- CreateIndex
CREATE INDEX "YellowBook_year_idx" ON "YellowBook"("year");

-- CreateIndex
CREATE INDEX "YellowBook_price_idx" ON "YellowBook"("price");

-- CreateIndex
CREATE INDEX "YellowBook_title_idx" ON "YellowBook"("title");
