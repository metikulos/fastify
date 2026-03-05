import fastify from 'fastify'
import mongoose from "mongoose"
const User = require("./User")

const app = fastify()
const mongoUrl = process.env.MONGODB_URI || "mongodb://localhost:27017/users"
/** connect to MongoDB datastore */
try {
    mongoose.connect(mongoUrl)
} catch (error) {
    console.error(error)
}
// Set a GET route "/"
app.get('/api/', function (request: any, reply: { send: (arg0: string) => void }) {
    reply.send("Our first route")
})

app.get("/api/users", (request: any, reply: { send: (arg0: { error: any }) => void }) => {
    User.find({}, (err: any, users: any) => {
        if(!err) {
            reply.send(users)
        } else {
            reply.send({ error: err })
        }
    })
})

app.get("/api/users/:userId", (request: { params: { userId: any } }, reply: { send: (arg0: { error: any }) => void }) => {
    var userId = request.params.userId
    User.findById(userId, (err: any, user: any) => {
        if(!err) {
            reply.send(user)
        } else {
            reply.send({ error: err })
        }
    })
})

app.post("/api/users", (request: { body: any }, reply: { send: (arg0: { error: any }) => void }) => {
    var user = request.body
    User.create(user, (err: any, user: any) => {
        if(!err) {
            reply.send(user)
        } else {
            reply.send({ error: err })
        }
    })
})

app.put("/api/users/:userId", (request: { params: { userId: any }; body: any }, reply: { send: (arg0: { error: any }) => void }) => {
    var userId = request.params.userId
    var newUserEdit = request.body
    User.findById(userId, (err: any, user: { age: any; name: any; email: any; save: (arg0: (er: any, savedUser: any) => void) => void }) => {
        if(!err) {
            user.age = newUserEdit.age
            user.name = newUserEdit.name
            user.email = newUserEdit.email
            user.save((er: any, savedUser: any) => {
                if(!er) {
                    reply.send(savedUser)
                } else {
                    reply.send(er)
                }
            })
        } else {
            reply.send({ error: err })
        }
    })
})

app.delete("/api/users/:userId", (request: { params: { userId: any } }, reply: { code: (arg0: number) => { (): any; new(): any; send: { (arg0: { message: string }): void; new(): any } }; send: (arg0: { error: any }) => void }) => {
    var userId = request.params.userId
    User.findById(userId, (err: any, user: { remove: (arg0: (er: any) => void) => void }) => {
        if(!err) {
            user.remove((er: any) => {
                if(!er) {
                    reply.code(200).send({"message":"USER DELETED"})
                } else {
                    reply.send({ error: er })
                }
            })
        } else {
            reply.send({ error: err })
        }
    })
})


// Start the server
app.listen(3000, function (err: any, address: any) {
    if (err) {
        console.error(err)
        process.exit(1)
    }
    console.log(`Server listening on ${address}`)
})