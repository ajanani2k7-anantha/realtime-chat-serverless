import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, DeleteCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

export const handler = async (event) => {

    const connectionId =
        event.requestContext.connectionId;

    await docClient.send(
        new DeleteCommand({
            TableName: "ChatConnections",
            Key: {
                connectionId
            }
        })
    );

    return {
        statusCode: 200,
        body: "Disconnected"
    };
};
