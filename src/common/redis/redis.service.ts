import { Injectable, OnModuleInit } from "@nestjs/common";
import Redis from "ioredis"

@Injectable()
export class RedisService implements OnModuleInit{
    private client: Redis;
    onModuleInit() {
        this.client=new Redis({
            host:"localhost"
        })
    }
    async set(key:string,values:number){
        await this.client.set(key,values, "EX", 120) 
    }

    async get(key:string){
        return await this.client.get(key)
    }

    async del(key:string){
        await this.client.del(key)
    }
}