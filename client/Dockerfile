# Χρησιμοποιούμε μια επίσημη Node.js image ως βάση
FROM node:18-alpine

# Ορίζουμε τον φάκελο εργασίας μέσα στο container
WORKDIR /app

# Αντιγράφουμε τα package.json και package-lock.json
COPY package*.json ./

# Εγκαθιστούμε τις εξαρτήσεις του project
RUN npm install

# Αντιγράφουμε τον υπόλοιπο κώδικα της εφαρμογής
COPY . .

# Εκθέτουμε τη θύρα 3000 για να είναι προσβάσιμη από τον έξω κόσμο
EXPOSE 3000

# Η εντολή που θα τρέξει όταν ξεκινήσει το container
CMD ["npm", "start"]
