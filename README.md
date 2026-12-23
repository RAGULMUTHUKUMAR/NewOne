# Ragul M Portfolio

Production portfolio for Ragul M, an Associate Software Engineer specializing in React, React Native, Node.js, Golang, IoT systems, databases, Docker, and AWS.

## Development

```bash
npm install
npm run dev
```

## Production

```bash
npm run lint
npm run build
npm run preview
```

The deployable static output is generated in `dist/`.

## Contact delivery

The contact form uses EmailJS when `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_USER_ID` are configured. Without those variables, it safely opens the visitor's email client with a pre-filled message.

