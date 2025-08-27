-- CreateTable
CREATE TABLE "ExtractionField" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "classification" TEXT NOT NULL,
    "fieldName" TEXT NOT NULL,
    "fieldLabel" TEXT NOT NULL,
    "fieldType" TEXT NOT NULL DEFAULT 'TEXT',
    "isRequired" BOOLEAN NOT NULL DEFAULT false,
    "options" TEXT,
    "placeholder" TEXT,
    "validationRule" TEXT,
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "EmailExtraction" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "emailId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "EmailExtraction_emailId_fkey" FOREIGN KEY ("emailId") REFERENCES "Email" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "EmailExtractionData" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "emailExtractionId" TEXT NOT NULL,
    "extractionFieldId" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "EmailExtractionData_emailExtractionId_fkey" FOREIGN KEY ("emailExtractionId") REFERENCES "EmailExtraction" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "EmailExtractionData_extractionFieldId_fkey" FOREIGN KEY ("extractionFieldId") REFERENCES "ExtractionField" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "ExtractionField_classification_fieldName_key" ON "ExtractionField"("classification", "fieldName");

-- CreateIndex
CREATE UNIQUE INDEX "EmailExtractionData_emailExtractionId_extractionFieldId_key" ON "EmailExtractionData"("emailExtractionId", "extractionFieldId");
