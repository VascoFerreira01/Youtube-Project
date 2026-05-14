import { pgTable, primaryKey, uuid } from "drizzle-orm/pg-core";
import { CourseTable } from "./course";
import { ProductTable } from "./product";
import { createdAt, updatedAt } from "../schemaHelpers";
import { relations } from "drizzle-orm";

export const CourseProductTable = pgTable('course_products', {
    courseId: uuid().notNull().references(()=> CourseTable.id, {onDelete : 'restrict'}), 
    // restrict because we dont want to delete the course if the products is deleted


    productId: uuid().notNull().references(()=> ProductTable.id, {onDelete : 'cascade'}),
    // cascade because we want to delete the product we need to delete the relations with the course
    updatedAt,
    createdAt
},
t => [primaryKey({columns : [t.courseId, t.productId]})]
)

export  const CourseProductRelations = relations(CourseProductTable, ({one}) => ({
    course: one(CourseTable, {
        fields : [CourseProductTable.courseId],
        references : [CourseTable.id],
    }),
    product: one(ProductTable, {
        fields : [CourseProductTable.productId], 
        references : [ProductTable.id]

    })
    }))