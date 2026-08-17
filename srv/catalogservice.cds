using { db.books as mybook } from '../db/booksdatamodel';

service Librarysrv {
    entity Bookset as projection on mybook.Books;
}