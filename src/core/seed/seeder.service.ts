import { Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { PrismaService } from "../database/prisma.service";
import argon from "argon2"

@Injectable()
export class SeederService implements OnModuleInit {
    constructor(private prisma: PrismaService) { }
    async onModuleInit() {

        let existCenter = await this.prisma.center.findFirst({
            where: {
                name: "Demo"
            }
        })
        if (existCenter) {
            return;
        }
        let center = await this.prisma.center.create({
            data: {
                name: "Demo"
            },
            select: {
                id: true
            }
        })

        let existBranch = await this.prisma.branch.findFirst({
            where: {
                phone: "+998900000000",
            }
        })

        if (existBranch) {
            return;
        }


        let branch = await this.prisma.branch.create({
            data: {
                name: "Demo branch",
                phone: "+998900000000",
                addres: "demo street",
                center_id: center.id
            },
            select: {
                id: true
            }
        })


        let existUser = await this.prisma.user.findFirst({
            where: {
                phone: "+998907727372"
            }
        })
        if (existUser) {
            Logger.log("Superadmin already exists")
            return;
        }

        await this.prisma.user.create({
            data: {
                fullname: "Abduganiyev",
                phone: "+998907727372",
                email: "biloldev@gmail.com",
                branch_id: branch.id,
                birth_date: new Date("2008-09-20"),
                role: "superadmin",
                gender: "male",
                password: await argon.hash("Salom12345@")
            }
        })

        Logger.log("Superadmin created!")
    }
}