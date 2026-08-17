const cds = require('@sap/cds');
const { INSERT } = require('@sap/cds/lib/ql/cds-ql');
const { results } = require('@sap/cds/lib/utils/cds-utils');
const {Books} = cds.entities;

module.exports = srv => {
    const db = cds.db;


  
    //Read
    srv.on('READ','BooksSet' , async(req,resp)=>{
        results=[];
        results = await db.run([
            SELECT.from (Books)
        ]);

        return results;
    });
      srv.before('CREATE','BooksSet' ,req=>{
        if(req.data.price<0) req.error(400,"price cannot be negative");
    });
    //create

    srv.on('CREATE','BooksSet',async(req,resp)=>{
        results=[];
        results = await cds.db.run([
            INSERT.into(Books).entities(req.data)
        ])
        .then((resolve,reject) => {
            if(resolve) 
                return req.data
            else 
                return cds.error(400,'Failed to create')
        })
        .catch(err=>{
            return req.error(500,'Server down try again in sometime'+err.toString());
        })

         return results;

    });
    //update
    
    srv.on('UPDATE','BooksSet',async(req,resp)=>{
        results=[];
        results = await cds.db.run([
            UPDATE(Books).set(req.data).where({ID : req.data.ID})
        ])
        .then((resolve,reject) => {
            if(resolve) 
                return req.data
            else 
                return cds.error(400,'Failed to update')
        })
        .catch(err=>{
            return req.error(500,'Server down try again in sometime'+err.toString());
        })

         return results;

    });
    srv.after('UPDATE','BooksSet',data=>{
        console.log('books updated:${data.ID}');
    })
    //delete
     srv.on('DELETE','BooksSet',async(req,resp)=>{
        results=[];
        results = await cds.db.run([
            DELETE.from(Books).where({ID : req.data.ID})
        ])

    });
}
