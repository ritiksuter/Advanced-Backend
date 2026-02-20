import {gql} from 'graphql-tag';

export const commonTypeDefs = gql`
    enum Role {
        USER
        ADMIN
    }
    
    enum TaskStatus {
        TODO
        IN_PROGRESS
        DONE
    }
`