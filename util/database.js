// const Sequelize = require('sequelize');

// const sequelize = new Sequelize('node-complete', 'root', 'nodecomplete', {
//   dialect: 'mysql',
//   host: 'localhost'
// });

// module.exports = sequelize;

const mongodb = require('mongodb')
const MongoClient = mongodb.MongoClient
let _db
const mongoConnect = callback =>{
  MongoClient.connect(
      'mongodb+srv://sureshudavalapati_db_user:F9mFOepuntfWSJaS@spn.6ibkpym.mongodb.net/test?retryWrites=true&w=majority',
      { useUnifiedTopology: true }
    )
      .then(client =>{
        console.log('Connected')
        _db= client.db() ;
        callback();
      })
      .catch(err =>{
        console.log(err);
        throw err;
      })
}

const getDb = () =>{
  if(_db){
    return _db;
  }
  throw 'No database found';
}
exports.mongoConnect = mongoConnect;
exports.getDb = getDb;
