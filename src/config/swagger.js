const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi= require("swagger-ui-express");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "GST Reminder API",
            version: "1.0.0",
            description: "Production-ready GST Reminder Backend API"
        },
        servers: [
            {
                url: "http://localhost:5000"
            }
        ],
        components: {
            securitySchemas:{
                bearerAuth:{
                    type: "http",
                    schema: "bearer",
                    bearerFormat: "JWT"
                }
            }
        },
        security:[
            {
                bearerAuth: []
            }
        ]
    },
    apis:["./src/routes/*.js"]

};
const specs = swaggerJsdoc(options);

module.exports = {
    swaggerUi,
    specs
};