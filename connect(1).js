import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

export const handler = async (event) => {

    const connectionId =
        event.requestContext.connectionId;

    await docClient.send(
        new PutCommand({
            TableName: "ChatConnections",
            Item: {
                connectionId
            }
        })
    );

    return {
        statusCode: 200,
        body: "Connected"
    };
};
