const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi= require("swagger-ui-express");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "GST Due Date Reminder API",
            version: "2.0.0",
            description: "Production-ready GST Reminder REST API with JWT Authentication, Refresh Tokens, Profile Management, Dashboard Analytics, CSV Export, Cron Jobs, Email Notifications and Swagger Documentation."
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