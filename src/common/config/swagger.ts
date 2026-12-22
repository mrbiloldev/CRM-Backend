import {DocumentBuilder} from "@nestjs/swagger"

export const config = new DocumentBuilder().setTitle("CRM").addBearerAuth().build()