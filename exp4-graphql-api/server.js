
import express from 'express';
import { buildSchema } from 'graphql';
import { graphqlHTTP } from 'express-graphql';

const app = express();

// Sample student data
const students = [
    { id: '1', name: 'Tanmay', branch: 'ECE', age: 19 },
    { id: '2', name: 'Rahul', branch: 'CSE', age: 20 },
    { id: '3', name: 'Aman', branch: 'IT', age: 21 }
];

// GraphQL schema
const schema = buildSchema(`
    type Student {
        id: ID!
        name: String!
        branch: String!
        age: Int!
    }

    type Query {
        hello: String
        getStudents: [Student]
        getStudent(id: ID!): Student
    }
`);

// Resolver functions
const root = {
    hello: () => 'Welcome to GraphQL API!',

    getStudents: () => students,

    getStudent: ({ id }) =>
        students.find(student => student.id === id)
};

// GraphQL endpoint
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

const PORT = 4000;

app.listen(PORT, () => {
    console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});
