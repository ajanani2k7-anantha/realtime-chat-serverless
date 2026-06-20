import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  PutCommand,
  ScanCommand
} from "@aws-sdk/lib-dynamodb";

import {
  ApiGatewayManagementApiClient,
  PostToConnectionCommand
} from "@aws-sdk/client-apigatewaymanagementapi";

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

export const handler = async (event) => {

  console.log("EVENT:", JSON.stringify(event));

  const body = JSON.parse(event.body);
  const message = body.message;

  console.log("Message received:", message);

  // Save message
  await docClient.send(
    new PutCommand({
      TableName: "messages",
      Item: {
        messageId: Date.now().toString(),
        message,
        timestamp: new Date().toISOString()
      }
    })
  );

  console.log("Message saved to DynamoDB");

  // Get all connections
  const connections = await docClient.send(
    new ScanCommand({
      TableName: "ChatConnections"
    })
  );

  console.log(
    "Connections:",
    JSON.stringify(connections.Items)
  );

  const apiClient =
    new ApiGatewayManagementApiClient({
      endpoint:
        "https://urdizxw925.execute-api.us-east-1.amazonaws.com/production"
    });

  // Broadcast to all connected clients
  for (const connection of connections.Items || []) {

    try {

      console.log(
        "Sending to:",
        connection.connectionId
      );

      await apiClient.send(
        new PostToConnectionCommand({
          ConnectionId: connection.connectionId,
          Data: JSON.stringify({
            message
          })
        })
      );

      console.log("Sent successfully");

    } catch (err) {

      console.log(
        "Broadcast Error:",
        JSON.stringify(err)
      );

    }
  }

  return {
    statusCode: 200,
    body: "Message sent"
  };
};
