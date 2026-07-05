-- CreateTable
CREATE TABLE "GstReminder" (
    "id" SERIAL NOT NULL,
    "gstNumber" TEXT NOT NULL,
    "businessName" TEXT NOT NULL,
    "dueDate" TIMESTAMP(3) NOT NULL,
    "email" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'Pending',
    "userId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GstReminder_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "GstReminder" ADD CONSTRAINT "GstReminder_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
