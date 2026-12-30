
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

// Sample student data
const students = [
    { id: '1', name: 'Pari', course: 'CSE' },
    { id: '2', name: 'Aarav', course: 'IT' }
];

// Define schema
const schema = buildSchema(`
    type Student {
        id: ID
        name: String
        course: String
    }

    type Query {
        hello: String
        students: [Student]
    }
`);

// Resolver
const root = {
    hello: () => 'Welcome to GraphQL',

    students: () => students
};

// GraphQL endpoint
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start server
app.listen(4000, () => {
    console.log('GraphQL server running on port 4000');
});
