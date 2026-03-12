import 'dotenv/config';
import {Sequelize} from 'sequelize';

const {
    MYSQL_HOST,
    MYSQL_USER,
    MYSQL_PASSWORD,
    MYSQL_DATABASE,
    MYSQL_PORT,
} = process.env

export const sequelize = new Sequelize(  MYSQL_DATABASE, MYSQL_USER, MYSQL_PASSWORD,{
    host: MYSQL_HOST,
    port: MYSQL_PORT,
    dialect: 'mysql',
    dialectOptions: {
        ssl:{
            rejectUnauthorized: false
        }
    },
    logging: false,
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
})
export const connectDB = async () => {
    try{
        await sequelize.authenticate();
        console.log('Connected successfully');
    }catch(err){
        console.log('Unable to connect to the database');
        process.exit(1);
    }
}
