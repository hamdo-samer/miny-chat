# Miny Chat

An Arabic, right-to-left chat room for two or more tabs on one computer. TypeScript and Express serve the interface and its JSON API from the same local origin.

![Two participants in the local chat room](docs/preview.png)

## Run

Use Node.js 22 or later. In the project folder run the following commands.

    npm ci
    npm test
    npm start

Open http://127.0.0.1:3100 in two tabs and use different display names. The test command also compiles the application. To build without tests, run npm run build.

## Design

- The controller validates input and returns the saved message with its ID and timestamp.
- The service retains the last 200 messages in memory. Restarting clears the room.
- Visible tabs refresh every 1.6 seconds. Text is rendered with textContent.
- The server binds to loopback. Display names are labels, not verified identities. Keep this demo on your own computer and use sample messages only.

## تجربة بالعربية

افتح الغرفة في تبويبين وأدخل اسمًا مختلفًا في كل تبويب. يقرأ جميع مستخدمي الغرفة الرسائل نفسها. لا تستخدم معلومات شخصية أو سرية. ينتهي السجل عند إيقاف الخادم.
