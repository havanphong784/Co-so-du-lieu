const mcqData = [
    {
        id: 171,
        category: "Exam DB01",
        question: "How many JDBC driver types does Sun define?",
        options: {
            A: "Four",
            B: "Three",
            C: "Two",
            D: "One"
        },
        answer: "A",
        source: "De thi DB01 Cau 1"
    },
    {
        id: 172,
        category: "Exam DB01",
        question: "What SQL structure is used to limit column values of a table?",
        options: {
            A: "The LIMIT constraint",
            B: "The COUNT constraint",
            C: "The VALUE constraint",
            D: "The CHECK constraint"
        },
        answer: "D",
        source: "De thi DB01 Cau 2"
    },
    {
        id: 173,
        category: "Exam DB01",
        question: "Which of the following statements is true concerning routines and triggers?",
        options: {
            A: "Both have to be called to operate.",
            B: "Both are stored in the database.",
            C: "Both consist of procedural code.",
            D: "Both run automatically."
        },
        answer: "B",
        source: "De thi DB01 Cau 3"
    },
    {
        id: 174,
        category: "Exam DB01",
        question: "Data administrators are responsible for:",
        options: {
            A: "Writing application programs.",
            B: "Managing technical issues in the database environment.",
            C: "Overall management of data resources in an organization.",
            D: "Physical database design."
        },
        answer: "C",
        source: "De thi DB01 Cau 4"
    },
    {
        id: 175,
        category: "Exam DB01",
        question: "When assessing the table structure of an acquired set of tables with data, determining foreign keys is (part of) the:",
        options: {
            A: "Fourth step",
            B: "Second step",
            C: "Third step",
            D: "First step"
        },
        answer: "C",
        source: "De thi DB01 Cau 5"
    },
    {
        id: 176,
        category: "Exam DB01",
        question: "An attribute that names or identifies entity instances is a(n):",
        options: {
            A: "Identifier",
            B: "Entity",
            C: "Attribute",
            D: "Relationship"
        },
        answer: "A",
        source: "De thi DB01 Cau 6"
    },
    {
        id: 177,
        category: "Exam DB01",
        question: "SQL stands for ________ .",
        options: {
            A: "Structured Query Language",
            B: "Sequential Question Language",
            C: "Structured Question Language",
            D: "Sequential Query Language"
        },
        answer: "A",
        source: "De thi DB01 Cau 7"
    },
    {
        id: 178,
        category: "Exam DB01",
        question: "SQL data definition commands make up a(n) ________ .",
        options: {
            A: "HTML",
            B: "XML",
            C: "DDL",
            D: "DML"
        },
        answer: "C",
        source: "De thi DB01 Cau 8"
    },
    {
        id: 179,
        category: "Exam DB01",
        question: "A relational database consists of a collection of",
        options: {
            A: "Fields",
            B: "Keys",
            C: "Tables",
            D: "Records"
        },
        answer: "C",
        source: "De thi DB01 Cau 9"
    },
    {
        id: 180,
        category: "Exam DB01",
        question: "________ was adopted as a national standard by ANSI in 1992.",
        options: {
            A: "Microsoft Access",
            B: "SQL",
            C: "DBase",
            D: "Oracle"
        },
        answer: "B",
        source: "De thi DB01 Cau 10"
    },
    {
        id: 181,
        category: "Exam DB01",
        question: "One solution to the multivalued dependency constraint problem is to:",
        options: {
            A: "Split the relation into two relations, each with a single theme.",
            B: "Create a new theme.",
            C: "Change the theme.",
            D: "Add a composite key."
        },
        answer: "A",
        source: "De thi DB01 Cau 11"
    },
    {
        id: 182,
        category: "Exam DB01",
        question: "The DROP TABLE statement:",
        options: {
            A: "Deletes the table structure along with the table data.",
            B: "Deletes the table structure only.",
            C: "Is not an SQL statement.",
            D: "Works whether or not referential integrity constraints would be violated."
        },
        answer: "A",
        source: "De thi DB01 Cau 12"
    },
    {
        id: 183,
        category: "Exam DB01",
        question: "Properties that describe the characteristics of entities are called:",
        options: {
            A: "Entities",
            B: "Identifiers",
            C: "Attributes",
            D: "Relationships"
        },
        answer: "C",
        source: "De thi DB01 Cau 13"
    },
    {
        id: 184,
        category: "Exam DB01",
        question: "Views constructed from SQL SELECT statements that conform to the SQL-92 standard may not contain:",
        options: {
            A: "ORDER BY",
            B: "WHERE",
            C: "GROUP BY",
            D: "FROM"
        },
        answer: "A",
        source: "De thi DB01 Cau 14"
    },
    {
        id: 185,
        category: "Exam DB01",
        question: "Metadata enables database designers and users to do all of the following except:",
        options: {
            A: "What the data mean",
            B: "Understand what data exist",
            C: "What the fine distinctions are between similar data items",
            D: "Sample data"
        },
        answer: "D",
        source: "De thi DB01 Cau 15"
    },
    {
        id: 186,
        category: "Exam DB01",
        question: "Entities can be associated with one another in which of the following?",
        options: {
            A: "Relationships",
            B: "Identifiers",
            C: "Entities",
            D: "Attributes"
        },
        answer: "A",
        source: "De thi DB01 Cau 16"
    },
    {
        id: 187,
        category: "Exam DB01",
        question: "The SQL statement to create a view is:",
        options: {
            A: "CREATE VIEW",
            B: "NEW VIEW",
            C: "MAKE VIEW",
            D: "INSERT VIEW"
        },
        answer: "A",
        source: "De thi DB01 Cau 17"
    },
    {
        id: 188,
        category: "Exam DB01",
        question: "Which of the following is a group of one or more attributes that uniquely identifies a row?",
        options: {
            A: "Tuple",
            B: "Key",
            C: "Relation",
            D: "Determinant"
        },
        answer: "B",
        source: "De thi DB01 Cau 18"
    },
    {
        id: 189,
        category: "Exam DB01",
        question: "Embedded SQL is which of the following?",
        options: {
            A: "Hard-coded SQL statements in a procedure.",
            B: "Hard-coded SQL statements in a program language such as Java.",
            C: "Hard-coded SQL statements in a trigger.",
            D: "The process of making an application capable of generating specific SQL code on the fly."
        },
        answer: "B",
        source: "De thi DB01 Cau 19"
    },
    {
        id: 190,
        category: "Exam DB01",
        question: "A view is which of the following?",
        options: {
            A: "A virtual table that can be accessed via SQL commands.",
            B: "A base table that can be accessed via SQL commands.",
            C: "A virtual table that cannot be accessed via SQL commands.",
            D: "A base table that cannot be accessed via SQL commands."
        },
        answer: "A",
        source: "De thi DB01 Cau 20"
    },
    {
        id: 191,
        category: "Exam DB01",
        question: "Which one of the following sorts rows in SQL?",
        options: {
            A: "ALIGN BY",
            B: "ORDER BY",
            C: "SORT BY",
            D: "GROUP BY"
        },
        answer: "B",
        source: "De thi DB01 Cau 21"
    },
    {
        id: 192,
        category: "Exam DB01",
        question: "A ________ in a table represents a relationship among a set of values.",
        options: {
            A: "Row",
            B: "Column",
            C: "Key",
            D: "Entry"
        },
        answer: "A",
        source: "De thi DB01 Cau 22"
    },
    {
        id: 193,
        category: "Exam DB01",
        question: "What is an SQL virtual table that is constructed from other tables?",
        options: {
            A: "Another table",
            B: "Query results",
            C: "A relation",
            D: "A view"
        },
        answer: "D",
        source: "De thi DB01 Cau 23"
    },
    {
        id: 194,
        category: "Exam DB01",
        question: "Which one of the following is a procedural language?",
        options: {
            A: "Tuple relational calculus",
            B: "Relational algebra",
            C: "Domain relational calculus",
            D: "Query language"
        },
        answer: "B",
        source: "De thi DB01 Cau 24"
    },
    {
        id: 195,
        category: "Exam DB01",
        question: "A subquery in an SQL SELECT statement:",
        options: {
            A: "Cannot have its results sorted using ORDER BY.",
            B: "Has a distinct form that cannot be duplicated by a join.",
            C: "Can only be used with two tables.",
            D: "Can always be duplicated by a join."
        },
        answer: "A",
        source: "De thi DB01 Cau 25"
    },
    {
        id: 196,
        category: "Exam DB01",
        question: "The result of a SQL SELECT statement is a(n) ________ .",
        options: {
            A: "Table",
            B: "File",
            C: "Report",
            D: "Form"
        },
        answer: "A",
        source: "De thi DB01 Cau 26"
    },
    {
        id: 197,
        category: "Exam DB01",
        question: "You can add a row using SQL in a database with which of the following?",
        options: {
            A: "INSERT",
            B: "MAKE",
            C: "CREATE",
            D: "NEW"
        },
        answer: "A",
        source: "De thi DB01 Cau 27"
    },
    {
        id: 198,
        category: "Exam DB01",
        question: "When three or more AND and OR conditions are combined, it is easier to use the SQL keyword(s):",
        options: {
            A: "IN",
            B: "LIKE",
            C: "NOT IN",
            D: "IN and NOT IN"
        },
        answer: "D",
        source: "De thi DB01 Cau 28"
    },
    {
        id: 199,
        category: "Exam DB01",
        question: "Using the SQL GROUP BY phrase with a SELECT statement can help detect which of the following problems?",
        options: {
            A: "The general-purpose remarks column problem",
            B: "The missing values problem",
            C: "The inconsistent values problem",
            D: "The multivalue, multicolumn problem"
        },
        answer: "D",
        source: "De thi DB01 Cau 29"
    },
    {
        id: 200,
        category: "Exam DB01",
        question: "The command to eliminate a table from a database is:",
        options: {
            A: "REMOVE TABLE CUSTOMER;",
            B: "DROP TABLE CUSTOMER;",
            C: "DELETE TABLE CUSTOMER;",
            D: "UPDATE TABLE CUSTOMER;"
        },
        answer: "B",
        source: "De thi DB01 Cau 30"
    },
    {
        id: 201,
        category: "Exam DB01",
        question: "Using which language can a user request information from a database?",
        options: {
            A: "Query",
            B: "Structural",
            C: "Relational",
            D: "Compiler"
        },
        answer: "A",
        source: "De thi DB01 Cau 31"
    },
    {
        id: 202,
        category: "Exam DB01",
        question: "Table is synonymous with the term:",
        options: {
            A: "Record",
            B: "Column",
            C: "Relation",
            D: "Field"
        },
        answer: "C",
        source: "De thi DB01 Cau 32"
    },
    {
        id: 203,
        category: "Exam DB01",
        question: "The Microsoft Access wildcards are ____ and ____ .",
        options: {
            A: "question mark (?); asterisk (*)",
            B: "underscore(_); question mark (?)",
            C: "percent sign (%); underscore (_)",
            D: "asterisk (*); percent sign (%)"
        },
        answer: "A",
        source: "De thi DB01 Cau 33"
    },
    {
        id: 204,
        category: "Exam DB01",
        question: "Which of the following is not a restriction for a table to be a relation?",
        options: {
            A: "The columns must be ordered.",
            B: "No two rows in a table may be identical.",
            C: "The cells of the table must contain a single value.",
            D: "All of the entries in any column must be of the same kind."
        },
        answer: "A",
        source: "De thi DB01 Cau 34"
    },
    {
        id: 205,
        category: "Exam DB01",
        question: "Which one of the following is a set of one or more attributes taken collectively to uniquely identify a record?",
        options: {
            A: "Candidate key",
            B: "Foreign key",
            C: "Sub key",
            D: "Super key"
        },
        answer: "D",
        source: "De thi DB01 Cau 35"
    },
    {
        id: 206,
        category: "Exam DB01",
        question: "What is not an advantage of stored procedures?",
        options: {
            A: "Code sharing",
            B: "Greater security",
            C: "SQL can be optimized",
            D: "Increased network traffic"
        },
        answer: "D",
        source: "De thi DB01 Cau 36"
    },
    {
        id: 207,
        category: "Exam DB01",
        question: "SQL is:",
        options: {
            A: "A DBMS",
            B: "An operating system",
            C: "A data sublanguage",
            D: "A programming language"
        },
        answer: "C",
        source: "De thi DB01 Cau 37"
    },
    {
        id: 208,
        category: "Exam DB01",
        question: "A relation is considered a:",
        options: {
            A: "Column",
            B: "Three dimensional table",
            C: "Two dimensional table",
            D: "One dimensional table"
        },
        answer: "C",
        source: "De thi DB01 Cau 38"
    },
    {
        id: 209,
        category: "Exam DB01",
        question: "Which of the following types of databases are the most common?",
        options: {
            A: "Department",
            B: "Workgroup",
            C: "Personal",
            D: "Enterprise"
        },
        answer: "D",
        source: "De thi DB01 Cau 39"
    },
    {
        id: 210,
        category: "Exam DB01",
        question: "Which one of the following attribute can be taken as a primary key?",
        options: {
            A: "Department",
            B: "Name",
            C: "Street",
            D: "Id"
        },
        answer: "D",
        source: "De thi DB01 Cau 40"
    },
    {
        id: 211,
        category: "Exam DB12",
        question: "Helping people keep track of things is the purpose of a(n) ________ .",
        options: {
            A: "relationship",
            B: "database",
            C: "instance",
            D: "table"
        },
        answer: "B",
        source: "Exam DB12 Cau 1"
    },
    {
        id: 212,
        category: "Exam DB12",
        question: "Creating a read-only database is a task that is ________ assigned to beginning database professionals.",
        options: {
            A: "Commonly",
            B: "Always",
            C: "Seldom",
            D: "Never"
        },
        answer: "C",
        source: "Exam DB12 Cau 2"
    },
    {
        id: 213,
        category: "Exam DB12",
        question: "A UNION query is which of the following?",
        options: {
            A: "Combines the output from multiple queries and does not include the same number of columns.",
            B: "Combines the output from no more than two queries and does not include the same number of columns.",
            C: "Combines the output from multiple queries and must include the same number of columns.",
            D: "Combines the output from no more than two queries and must include the same number of columns."
        },
        answer: "C",
        source: "Exam DB12 Cau 3"
    },
    {
        id: 214,
        category: "Exam DB12",
        question: "A domain is atomic if elements of the domain are considered to be ____________ units.",
        options: {
            A: "Indivisible",
            B: "Different",
            C: "Divisible",
            D: "Constant"
        },
        answer: "A",
        source: "Exam DB12 Cau 4"
    },
    {
        id: 215,
        category: "Exam DB12",
        question: "Which of the following are the five built-in functions provided by SQL?",
        options: {
            A: "SUM, AVG, MIN, MAX, SUB",
            B: "SUM, AVG, MIN, MAX, NAME",
            C: "COUNT, SUM, AVG, MAX, MIN",
            D: "SUM, AVG, SUB, DIV, MIN"
        },
        answer: "C",
        source: "Exam DB12 Cau 5"
    },
    {
        id: 216,
        category: "Exam DB12",
        question: "Which of the following is valid SQL for an Index?",
        options: {
            A: "CHANGE INDEX ID",
            B: "CREATE INDEX ID",
            C: "ADD INDEX ID",
            D: "REMOVE INDEX ID"
        },
        answer: "B",
        source: "Exam DB12 Cau 6"
    },
    {
        id: 217,
        category: "Exam DB12",
        question: "The result of a SQL SELECT statement is a(n) ________ .",
        options: {
            A: "form",
            B: "file",
            C: "report",
            D: "table"
        },
        answer: "D",
        source: "Exam DB12 Cau 7"
    },
    {
        id: 218,
        category: "Exam DB12",
        question: "Which of the following is true concerning a procedure?",
        options: {
            A: "You do not create them with SQL.",
            B: "They are the same thing as a function.",
            C: "They include procedural and SQL statements.",
            D: "They do not need to have a unique name."
        },
        answer: "C",
        source: "Exam DB12 Cau 8"
    },
    {
        id: 219,
        category: "Exam DB12",
        question: "SQL data definition commands make up a(n) ________ .",
        options: {
            A: "DDL",
            B: "DML",
            C: "HTML",
            D: "XML"
        },
        answer: "A",
        source: "Exam DB12 Cau 9"
    },
    {
        id: 220,
        category: "Exam DB12",
        question: "The SQL command to create a table is:",
        options: {
            A: "NEW TABLE",
            B: "CREATE TABLE",
            C: "INSERT TABLE",
            D: "MAKE TABLE"
        },
        answer: "B",
        source: "Exam DB12 Cau 10"
    },
    {
        id: 221,
        category: "Exam DB12",
        question: "Which of the following is NOT a basic element of all versions of the E-R model?",
        options: {
            A: "Entities",
            B: "Primary keys",
            C: "Relationships",
            D: "Attributes"
        },
        answer: "B",
        source: "Exam DB12 Cau 11"
    },
    {
        id: 222,
        category: "Exam DB12",
        question: "A subquery in an SQL SELECT statement:",
        options: {
            A: "Cannot have its results sorted using ORDER BY.",
            B: "Can always be duplicated by a join.",
            C: "Can only be used with two tables.",
            D: "Has a distinct form that cannot be duplicated by a join."
        },
        answer: "A",
        source: "Exam DB12 Cau 12"
    },
    {
        id: 223,
        category: "Exam DB12",
        question: "The SQL keyword(s) ________ is used with wildcards.",
        options: {
            A: "IN and NOT IN",
            B: "NOT IN",
            C: "LIKE",
            D: "IN"
        },
        answer: "C",
        source: "Exam DB12 Cau 13"
    },
    {
        id: 224,
        category: "Exam DB12",
        question: "Which of the following types of databases are the most common?",
        options: {
            A: "Enterprise",
            B: "Personal",
            C: "Workgroup",
            D: "Department"
        },
        answer: "A",
        source: "Exam DB12 Cau 14"
    },
    {
        id: 225,
        category: "Exam DB12",
        question: "Which one of the following is a set of one or more attributes taken collectively to uniquely identify a record?",
        options: {
            A: "Candidate key",
            B: "Sub key",
            C: "Super key",
            D: "Foreign key"
        },
        answer: "C",
        source: "Exam DB12 Cau 15"
    },
    {
        id: 226,
        category: "Exam DB12",
        question: "Which one of the following is a procedural language?",
        options: {
            A: "Relational algebra",
            B: "Query language",
            C: "Domain relational calculus",
            D: "Tuple relational calculus"
        },
        answer: "A",
        source: "Exam DB12 Cau 16"
    },
    {
        id: 227,
        category: "Exam DB12",
        question: "The primary key is selected from the:",
        options: {
            A: "Composite keys",
            B: "Determinants",
            C: "Candidate keys",
            D: "Foreign keys"
        },
        answer: "C",
        source: "Exam DB12 Cau 17"
    },
    {
        id: 228,
        category: "Exam DB12",
        question: "An attribute that names or identifies entity instances is a(n):",
        options: {
            A: "Attribute",
            B: "Identifier",
            C: "Relationship",
            D: "Entity"
        },
        answer: "B",
        source: "Exam DB12 Cau 18"
    },
    {
        id: 229,
        category: "Exam DB12",
        question: "The command to eliminate a table from a database is:",
        options: {
            A: "DROP TABLE CUSTOMER;",
            B: "REMOVE TABLE CUSTOMER;",
            C: "DELETE TABLE CUSTOMER;",
            D: "UPDATE TABLE CUSTOMER;"
        },
        answer: "A",
        source: "Exam DB12 Cau 19"
    },
    {
        id: 230,
        category: "Exam DB12",
        question: "You can add a row using SQL in a database with which of the following?",
        options: {
            A: "NEW",
            B: "CREATE",
            C: "MAKE",
            D: "INSERT"
        },
        answer: "D",
        source: "Exam DB12 Cau 20"
    },
    {
        id: 231,
        category: "Exam DB12",
        question: "A functional dependency is a relationship between or among:",
        options: {
            A: "Attributes",
            B: "Tables",
            C: "Rows",
            D: "Relations"
        },
        answer: "A",
        source: "Exam DB12 Cau 21"
    },
    {
        id: 232,
        category: "Exam DB12",
        question: "A relational database consists of a collection of",
        options: {
            A: "Fields",
            B: "Records",
            C: "Tables",
            D: "Keys"
        },
        answer: "C",
        source: "Exam DB12 Cau 22"
    },
    {
        id: 233,
        category: "Exam DB12",
        question: "________ is an open source DBMS product that runs on UNIX, Linux and Windows.",
        options: {
            A: "Sun ACCESS",
            B: "JSP/SQL",
            C: "JDBC/SQL",
            D: "MySQL"
        },
        answer: "D",
        source: "Exam DB12 Cau 23"
    },
    {
        id: 234,
        category: "Exam DB12",
        question: "A key:",
        options: {
            A: "Identifies a row.",
            B: "Must always be composed of two or more columns.",
            C: "Identifies a column",
            D: "Can only be one column."
        },
        answer: "A",
        source: "Exam DB12 Cau 24"
    },
    {
        id: 235,
        category: "Exam DB12",
        question: "Which of the following is a group of one or more attributes that uniquely identifies a row?",
        options: {
            A: "Key",
            B: "Tuple",
            C: "Determinant",
            D: "Relation"
        },
        answer: "A",
        source: "Exam DB12 Cau 25"
    },
    {
        id: 236,
        category: "Exam DB12",
        question: "To remove duplicate rows from the results of an SQL SELECT statement, the ________ qualifier specified must be included.",
        options: {
            A: "DISTINCT",
            B: "UNIQUE",
            C: "SINGLE",
            D: "ONLY"
        },
        answer: "A",
        source: "Exam DB12 Cau 26"
    },
    {
        id: 237,
        category: "Exam DB12",
        question: "If attributes A and B determine attribute C, then it is also true that:",
        options: {
            A: "(A,B) is a composite determinant.",
            B: "C is a determinant.",
            C: "A → C.",
            D: "B → C."
        },
        answer: "A",
        source: "Exam DB12 Cau 27"
    },
    {
        id: 238,
        category: "Exam DB12",
        question: "The HAVING clause does which of the following?",
        options: {
            A: "Acts like a WHERE clause but is used for rows rather than columns.",
            B: "Acts like a WHERE clause but is used for columns rather than groups.",
            C: "Acts like a WHERE clause but is used for groups rather than rows.",
            D: "Acts EXACTLY like a WHERE clause."
        },
        answer: "C",
        source: "Exam DB12 Cau 28"
    },
    {
        id: 239,
        category: "Exam DB12",
        question: "What is not an advantage of stored procedures?",
        options: {
            A: "SQL can be optimized",
            B: "Greater security",
            C: "Increased network traffic",
            D: "Code sharing"
        },
        answer: "C",
        source: "Exam DB12 Cau 29"
    },
    {
        id: 240,
        category: "Exam DB12",
        question: "A CASE SQL statement is which of the following?",
        options: {
            A: "A way to establish an IF-THEN-ELSE in SQL.",
            B: "A way to establish a loop in SQL.",
            C: "A way to establish a data definition in SQL.",
            D: "A way to establish an assignment in SQL."
        },
        answer: "A",
        source: "Exam DB12 Cau 30"
    },
    {
        id: 241,
        category: "Exam DB12",
        question: "An attribute is a(n):",
        options: {
            A: "Column of a table.",
            B: "Two dimensional table",
            C: "Row of a table",
            D: "Column of a table"
        },
        answer: "A",
        source: "Exam DB12 Cau 31"
    },
    {
        id: 242,
        category: "Exam DB12",
        question: "The term attribute refers to a ___________ of a table.",
        options: {
            A: "Tuple",
            B: "Column",
            C: "Key",
            D: "Record"
        },
        answer: "B",
        source: "Exam DB12 Cau 32"
    },
    {
        id: 243,
        category: "Exam DB12",
        question: "The Microsoft Access wildcards are ____ and ____ .",
        options: {
            A: "question mark (?); asterisk (*)",
            B: "asterisk (*); percent sign (%)",
            C: "underscore(_); question mark (?)",
            D: "percent sign (%); underscore (_)"
        },
        answer: "A",
        source: "Exam DB12 Cau 33"
    },
    {
        id: 244,
        category: "Exam DB12",
        question: "The term _______ is used to refer to a row.",
        options: {
            A: "Field",
            B: "Attribute",
            C: "Instance",
            D: "Tuple"
        },
        answer: "D",
        source: "Exam DB12 Cau 34"
    },
    {
        id: 245,
        category: "Exam DB12",
        question: "SQL is:",
        options: {
            A: "A data sublanguage",
            B: "A DBMS",
            C: "A programming language",
            D: "An operating system"
        },
        answer: "A",
        source: "Exam DB12 Cau 35"
    },
    {
        id: 246,
        category: "Exam DB12",
        question: "Which of the following is true concerning triggers?",
        options: {
            A: "You do not create them with SQL.",
            B: "They have an event, condition, and action.",
            C: "They execute against only some applications that access a database.",
            D: "They cannot cascade."
        },
        answer: "B",
        source: "Exam DB12 Cau 36"
    },
    {
        id: 247,
        category: "Exam DB12",
        question: "What is an SQL virtual table that is constructed from other tables?",
        options: {
            A: "Query results",
            B: "Another table",
            C: "A view",
            D: "A relation"
        },
        answer: "C",
        source: "Exam DB12 Cau 37"
    },
    {
        id: 248,
        category: "Exam DB12",
        question: "Which one of the following sorts rows in SQL?",
        options: {
            A: "ORDER BY",
            B: "ALIGN BY",
            C: "GROUP BY",
            D: "SORT BY"
        },
        answer: "A",
        source: "Exam DB12 Cau 38"
    },
    {
        id: 249,
        category: "Exam DB12",
        question: "The SQL keyword BETWEEN is used:",
        options: {
            A: "To limit the column displayed",
            B: "Sort the results",
            C: "For ranges",
            D: "As a wildcard"
        },
        answer: "C",
        source: "Exam DB12 Cau 39"
    },
    {
        id: 250,
        category: "Exam DB12",
        question: "Row is synonymous with the term:",
        options: {
            A: "Field",
            B: "Column",
            C: "Record",
            D: "Relation"
        },
        answer: "C",
        source: "Exam DB12 Cau 40"
    },
    {
        id: 251,
        category: "Exam DB13",
        question: "Which of the following is valid SQL for an Index?",
        options: {
            A: "CHANGE INDEX ID",
            B: "ADD INDEX ID",
            C: "CREATE INDEX ID",
            D: "REMOVE INDEX ID"
        },
        answer: "C",
        source: "Exam DB13 Cau 1"
    },
    {
        id: 252,
        category: "Exam DB13",
        question: "The result of a SQL SELECT statement is a(n) ________ .",
        options: {
            A: "table",
            B: "form",
            C: "file",
            D: "report"
        },
        answer: "A",
        source: "Exam DB13 Cau 2"
    },
    {
        id: 253,
        category: "Exam DB13",
        question: "When using the SQL INSERT statement:",
        options: {
            A: "Rows can be modified according to criteria only.",
            B: "Rows can be inserted into a table only one at a time only.",
            C: "Rows can either be inserted into a table one at a time or in groups.",
            D: "Rows cannot be copied in mass from one table to another only."
        },
        answer: "C",
        source: "Exam DB13 Cau 3"
    },
    {
        id: 254,
        category: "Exam DB13",
        question: "When three or more AND and OR conditions are combined, it is easier to use the SQL keyword(s):",
        options: {
            A: "NOT IN",
            B: "IN",
            C: "IN and NOT IN",
            D: "LIKE"
        },
        answer: "C",
        source: "Exam DB13 Cau 4"
    },
    {
        id: 255,
        category: "Exam DB13",
        question: "Which of the following is a correlated subquery?",
        options: {
            A: "Uses the result of an inner query to determine the processing of an inner query.",
            B: "Uses the result of an inner query to determine the processing of an outer query.",
            C: "Uses the result of an outer query to determine the processing of an outer query.",
            D: "Uses the result of an outer query to determine the processing of an inner query."
        },
        answer: "D",
        source: "Exam DB13 Cau 5"
    },
    {
        id: 256,
        category: "Exam DB13",
        question: "Which is NOT one of the most common types of SQL CHECK constraints?",
        options: {
            A: "Comparing one column value to another within the same table",
            B: "Lists of value",
            C: "Range checks",
            D: "System date"
        },
        answer: "D",
        source: "Exam DB13 Cau 6"
    },
    {
        id: 257,
        category: "Exam DB13",
        question: "An application where only one user accesses the database at a given time is an example of a(n) ________ .",
        options: {
            A: "Single-user database application",
            B: "Data mining database application",
            C: "E-commerce database application",
            D: "Multiuser database application"
        },
        answer: "A",
        source: "Exam DB13 Cau 7"
    },
    {
        id: 258,
        category: "Exam DB13",
        question: "The HAVING clause does which of the following?",
        options: {
            A: "Acts like a WHERE clause but is used for groups rather than rows.",
            B: "Acts like a WHERE clause but is used for rows rather than columns.",
            C: "Acts EXACTLY like a WHERE clause.",
            D: "Acts like a WHERE clause but is used for columns rather than groups."
        },
        answer: "A",
        source: "Exam DB13 Cau 8"
    },
    {
        id: 259,
        category: "Exam DB13",
        question: "A functional dependency is a relationship between or among:",
        options: {
            A: "Relations",
            B: "Attributes",
            C: "Tables",
            D: "Rows"
        },
        answer: "B",
        source: "Exam DB13 Cau 9"
    },
    {
        id: 260,
        category: "Exam DB13",
        question: "Which of the following is not a restriction for a table to be a relation?",
        options: {
            A: "The columns must be ordered.",
            B: "All of the entries in any column must be of the same kind.",
            C: "No two rows in a table may be identical.",
            D: "The cells of the table must contain a single value."
        },
        answer: "A",
        source: "Exam DB13 Cau 10"
    },
    {
        id: 261,
        category: "Exam DB13",
        question: "The command to remove rows from a table CUSTOMER is:",
        options: {
            A: "UPDATE FROM CUSTOMER ...",
            B: "DROP FROM CUSTOMER ...",
            C: "REMOVE FROM CUSTOMER ...",
            D: "DELETE FROM CUSTOMER WHERE ..."
        },
        answer: "D",
        source: "Exam DB13 Cau 11"
    },
    {
        id: 262,
        category: "Exam DB13",
        question: "Data administrators are responsible for:",
        options: {
            A: "Managing technical issues in the database environment.",
            B: "Writing application programs.",
            C: "Physical database design.",
            D: "Overall management of data resources in an organization."
        },
        answer: "D",
        source: "Exam DB13 Cau 12"
    },
    {
        id: 263,
        category: "Exam DB13",
        question: "One solution to the multivalued dependency constraint problem is to:",
        options: {
            A: "Split the relation into two relations, each with a single theme.",
            B: "Add a composite key.",
            C: "Change the theme.",
            D: "Create a new theme."
        },
        answer: "A",
        source: "Exam DB13 Cau 13"
    },
    {
        id: 264,
        category: "Exam DB13",
        question: "Creating a read-only database is a task that is ________ assigned to beginning database professionals.",
        options: {
            A: "Never",
            B: "Always",
            C: "Commonly",
            D: "Seldom"
        },
        answer: "D",
        source: "Exam DB13 Cau 14"
    },
    {
        id: 265,
        category: "Exam DB13",
        question: "To remove a relation from an SQL database, we use the ______ command.",
        options: {
            A: "DELETE TABLE",
            B: "PURGE TABLE",
            C: "DROP TABLE",
            D: "REMOVE TABLE"
        },
        answer: "C",
        source: "Exam DB13 Cau 15"
    },
    {
        id: 266,
        category: "Exam DB13",
        question: "Some advantages of the database approach include all, but:",
        options: {
            A: "Minimal data redundancy.",
            B: "Program-data dependency.",
            C: "Improved data consistency.",
            D: "Improved data sharing."
        },
        answer: "B",
        source: "Exam DB13 Cau 16"
    },
    {
        id: 267,
        category: "Exam DB13",
        question: "A domain is atomic if elements of the domain are considered to be ____________ units.",
        options: {
            A: "Divisible",
            B: "Different",
            C: "Indivisible",
            D: "Constant"
        },
        answer: "C",
        source: "Exam DB13 Cau 17"
    },
    {
        id: 268,
        category: "Exam DB13",
        question: "An attribute in a relation is a foreign key if the _______ key from one relation is used as an attribute in that relation.",
        options: {
            A: "Sub",
            B: "Super",
            C: "Candidate",
            D: "Primary"
        },
        answer: "D",
        source: "Exam DB13 Cau 18"
    },
    {
        id: 269,
        category: "Exam DB13",
        question: "To define what columns should be displayed in an SQL SELECT statement:",
        options: {
            A: "use USING to name the source table(s) and list the columns to be shown after WHERE.",
            B: "use USING to name the source table(s) and list the columns to be shown after SELECT.",
            C: "use FROM to name the source table(s) and list the columns to be shown after SELECT.",
            D: "use SELECT to name the source table(s) and list the columns to be shown after USING."
        },
        answer: "C",
        source: "Exam DB13 Cau 19"
    },
    {
        id: 270,
        category: "Exam DB13",
        question: "The following are components of a database except ________ .",
        options: {
            A: "reports",
            B: "metadata",
            C: "user data",
            D: "indexes"
        },
        answer: "A",
        source: "Exam DB13 Cau 20"
    },
    {
        id: 271,
        category: "Exam DB13",
        question: "What is not an advantage of stored procedures?",
        options: {
            A: "Increased network traffic",
            B: "SQL can be optimized",
            C: "Greater security",
            D: "Code sharing"
        },
        answer: "A",
        source: "Exam DB13 Cau 21"
    },
    {
        id: 272,
        category: "Exam DB13",
        question: "You can add a row using SQL in a database with which of the following?",
        options: {
            A: "CREATE",
            B: "NEW",
            C: "INSERT",
            D: "MAKE"
        },
        answer: "C",
        source: "Exam DB13 Cau 22"
    },
    {
        id: 273,
        category: "Exam DB13",
        question: "If attributes A and B determine attribute C, then it is also true that:",
        options: {
            A: "B → C.",
            B: "C is a determinant.",
            C: "A → C.",
            D: "(A,B) is a composite determinant."
        },
        answer: "D",
        source: "Exam DB13 Cau 23"
    },
    {
        id: 274,
        category: "Exam DB13",
        question: "A recursive relationship is a relationship between an entity and ________ .",
        options: {
            A: "A subtype entity",
            B: "An erchetype entity",
            C: "An instance entity",
            D: "Itself"
        },
        answer: "D",
        source: "Exam DB13 Cau 24"
    },
    {
        id: 275,
        category: "Exam DB13",
        question: "The DROP TABLE statement:",
        options: {
            A: "Deletes the table structure along with the table data.",
            B: "Works whether or not referential integrity constraints would be violated.",
            C: "Is not an SQL statement.",
            D: "Deletes the table structure only."
        },
        answer: "A",
        source: "Exam DB13 Cau 25"
    },
    {
        id: 276,
        category: "Exam DB13",
        question: "A subquery in an SQL SELECT statement:",
        options: {
            A: "Can always be duplicated by a join.",
            B: "Has a distinct form that cannot be duplicated by a join.",
            C: "Cannot have its results sorted using ORDER BY.",
            D: "Can only be used with two tables."
        },
        answer: "C",
        source: "Exam DB13 Cau 26"
    },
    {
        id: 277,
        category: "Exam DB13",
        question: "SQL data definition commands make up a(n) ________ .",
        options: {
            A: "DDL",
            B: "HTML",
            C: "DML",
            D: "XML"
        },
        answer: "A",
        source: "Exam DB13 Cau 27"
    },
    {
        id: 278,
        category: "Exam DB13",
        question: "A key:",
        options: {
            A: "Can only be one column.",
            B: "Must always be composed of two or more columns.",
            C: "Identifies a column",
            D: "Identifies a row."
        },
        answer: "D",
        source: "Exam DB13 Cau 28"
    },
    {
        id: 279,
        category: "Exam DB13",
        question: "The wildcard in a WHERE clause is useful when?",
        options: {
            A: "An exact match is necessary in a CREATE statement.",
            B: "An exact match is not possible in a SELECT statement.",
            C: "An exact match is necessary in a SELECT statement.",
            D: "An exact match is not possible in a CREATE statement."
        },
        answer: "B",
        source: "Exam DB13 Cau 29"
    },
    {
        id: 280,
        category: "Exam DB13",
        question: "How many JDBC driver types does Sun define?",
        options: {
            A: "Four",
            B: "Three",
            C: "One",
            D: "Two"
        },
        answer: "A",
        source: "Exam DB13 Cau 30"
    },
    {
        id: 281,
        category: "Exam DB13",
        question: "Row is synonymous with the term:",
        options: {
            A: "Record",
            B: "Field",
            C: "Column",
            D: "Relation"
        },
        answer: "A",
        source: "Exam DB13 Cau 31"
    },
    {
        id: 282,
        category: "Exam DB13",
        question: "The primary key is selected from the:",
        options: {
            A: "Determinants",
            B: "Foreign keys",
            C: "Composite keys",
            D: "Candidate keys"
        },
        answer: "D",
        source: "Exam DB13 Cau 32"
    },
    {
        id: 283,
        category: "Exam DB13",
        question: "SQL is:",
        options: {
            A: "An operating system",
            B: "A DBMS",
            C: "A programming language",
            D: "A data sublanguage"
        },
        answer: "D",
        source: "Exam DB13 Cau 33"
    },
    {
        id: 284,
        category: "Exam DB13",
        question: "Metadata enables database designers and users to do all of the following except:",
        options: {
            A: "Understand what data exist",
            B: "Sample data",
            C: "What the data mean",
            D: "What the fine distinctions are between similar data items."
        },
        answer: "B",
        source: "Exam DB13 Cau 34"
    },
    {
        id: 285,
        category: "Exam DB13",
        question: "Entities can be associated with one another in which of the following?",
        options: {
            A: "Attributes",
            B: "Relationships",
            C: "Entities",
            D: "Identifiers"
        },
        answer: "B",
        source: "Exam DB13 Cau 35"
    },
    {
        id: 286,
        category: "Exam DB13",
        question: "A relational database consists of a collection of",
        options: {
            A: "Tables",
            B: "Records",
            C: "Fields",
            D: "Keys"
        },
        answer: "A",
        source: "Exam DB13 Cau 36"
    },
    {
        id: 287,
        category: "Exam DB13",
        question: "What MySQL property is used to create a surrogate key in MySQL?",
        options: {
            A: "AUTO_INCREMENT",
            B: "UNIQUE",
            C: "SEQUENCE",
            D: "INDEX"
        },
        answer: "A",
        source: "Exam DB13 Cau 37"
    },
    {
        id: 288,
        category: "Exam DB13",
        question: "Because it contains a description of its own structure, a database is considered to be ________ .",
        options: {
            A: "described",
            B: "self-describing",
            C: "an application program",
            D: "metadata compatible"
        },
        answer: "B",
        source: "Exam DB13 Cau 38"
    },
    {
        id: 289,
        category: "Exam DB13",
        question: "SQL query and modification commands make up a(n) ________ .",
        options: {
            A: "DDL",
            B: "XML",
            C: "DML",
            D: "HTML"
        },
        answer: "C",
        source: "Exam DB13 Cau 39"
    },
    {
        id: 290,
        category: "Exam DB13",
        question: "Which of the following is NOT a type of SQL constraint?",
        options: {
            A: "FOREIGN KEY",
            B: "PRIMARY KEY",
            C: "UNIQUE",
            D: "ALTERNATE KEY"
        },
        answer: "D",
        source: "Exam DB13 Cau 40"
    },
{
        id: 111,
        category: "Chapter 4: SQL & DDL/DML",
        question: "What does SQL stand for?",
        options: {
            A: "Structured Question Language",
            B: "Structured Query Language",
            C: "Simple Query Logic",
            D: "Standard Query Language"
        },
        answer: "B",
        source: "Slide 2"
    },
    {
        id: 112,
        category: "Chapter 4: SQL & DDL/DML",
        question: "SQL is primarily classified as which type of language?",
        options: {
            A: "Procedural",
            B: "Object-Oriented",
            C: "Non-procedural (Declarative)",
            D: "Functional"
        },
        answer: "C",
        source: "Slide 4"
    },
    {
        id: 113,
        category: "Chapter 4: SQL & DDL/DML",
        question: "Which subset of SQL commands is used to define the database structure (e.g., creating tables)?",
        options: {
            A: "DML (Data Manipulation Language)",
            B: "DDL (Data Definition Language)",
            C: "DCL (Data Control Language)",
            D: "TCL (Transaction Control Language)"
        },
        answer: "B",
        source: "Slide 8"
    },
    {
        id: 114,
        category: "Chapter 4: SQL & DDL/DML",
        question: "Which of the following is a DML (Data Manipulation Language) command?",
        options: {
            A: "CREATE",
            B: "ALTER",
            C: "INSERT",
            D: "DROP"
        },
        answer: "C",
        source: "Slide 8"
    },
    {
        id: 115,
        category: "Chapter 4: SQL & DDL/DML",
        question: "Which command is used to remove a table definition and its data from the database entirely?",
        options: {
            A: "DELETE",
            B: "REMOVE",
            C: "DROP",
            D: "TRUNCATE"
        },
        answer: "C",
        source: "Slide 9"
    },
    {
        id: 116,
        category: "Chapter 4: SQL & DDL/DML",
        question: "Which command is used to modify the structure of an existing table (e.g., adding a new column)?",
        options: {
            A: "UPDATE",
            B: "CHANGE",
            C: "ALTER",
            D: "MODIFY"
        },
        answer: "C",
        source: "Slide 9"
    },
    {
        id: 117,
        category: "Chapter 4: SQL & DDL/DML",
        question: "Which data type is typically used to store variable-length character strings?",
        options: {
            A: "CHAR",
            B: "VARCHAR",
            C: "INTEGER",
            D: "BOOLEAN"
        },
        answer: "B",
        source: "DDL Data Types"
    },
    {
        id: 118,
        category: "Chapter 4: SQL & DDL/DML",
        question: "Which constraint ensures that a column cannot have a NULL value?",
        options: {
            A: "UNIQUE",
            B: "NOT NULL",
            C: "CHECK",
            D: "DEFAULT"
        },
        answer: "B",
        source: "Slide 17"
    },
    {
        id: 119,
        category: "Chapter 4: SQL & DDL/DML",
        question: "A Primary Key constraint implicitly includes which other constraint?",
        options: {
            A: "NOT NULL and UNIQUE",
            B: "FOREIGN KEY",
            C: "CHECK",
            D: "DEFAULT"
        },
        answer: "A",
        source: "Slide 17"
    },
    {
        id: 120,
        category: "Chapter 4: SQL & DDL/DML",
        question: "Which constraint is used to establish a relationship between two tables (referential integrity)?",
        options: {
            A: "PRIMARY KEY",
            B: "FOREIGN KEY",
            C: "INDEX",
            D: "UNIQUE"
        },
        answer: "B",
        source: "Slide 17"
    },
    {
        id: 121,
        category: "Chapter 4: SQL & DDL/DML",
        question: "What is the correct syntax to add a new record to a table?",
        options: {
            A: "ADD INTO table_name VALUES (...)",
            B: "INSERT INTO table_name VALUES (...)",
            C: "UPDATE table_name SET (...)",
            D: "CREATE ROW IN table_name VALUES (...)"
        },
        answer: "B",
        source: "Slide 3, 23"
    },
    {
        id: 122,
        category: "Chapter 4: SQL & DDL/DML",
        question: "Which statement is used to modify existing records in a table?",
        options: {
            A: "ALTER",
            B: "MODIFY",
            C: "UPDATE",
            D: "CHANGE"
        },
        answer: "C",
        source: "Slide 3, 23"
    },
    {
        id: 123,
        category: "Chapter 4: SQL & DDL/DML",
        question: "To prevent deleting all rows in a table when using the DELETE command, what clause should you include?",
        options: {
            A: "WHERE",
            B: "HAVING",
            C: "LIKE",
            D: "FROM"
        },
        answer: "A",
        source: "SQL DELETE safety"
    },
    {
        id: 124,
        category: "Chapter 4: SQL & DDL/DML",
        question: "Which DCL command is used to give a user permission to perform specific actions on database objects?",
        options: {
            A: "ALLOW",
            B: "GRANT",
            C: "REVOKE",
            D: "PERMIT"
        },
        answer: "B",
        source: "Slide 8"
    },
    {
        id: 125,
        category: "Chapter 4: SQL & DDL/DML",
        question: "In a CREATE TABLE statement, what does the DEFAULT clause do?",
        options: {
            A: "It prevents duplicate values.",
            B: "It provides a value for a column if none is specified during insertion.",
            C: "It ensures the value falls within a specific range.",
            D: "It automatically increments the value."
        },
        answer: "B",
        source: "Slide 17"
    },
    {
        id: 126,
        category: "Chapter 4: SQL & DDL/DML",
        question: "Which of the following is NOT a benefit of standardizing SQL mentioned in the slides?",
        options: {
            A: "Reduced training costs.",
            B: "Application portability.",
            C: "Reduced dependence on a single vendor.",
            D: "Increased complexity of code."
        },
        answer: "D",
        source: "Slide 7"
    },
    {
        id: 127,
        category: "Chapter 4: SQL & DDL/DML",
        question: "What distinguishes DELETE from DROP?",
        options: {
            A: "DELETE removes the table structure; DROP removes rows.",
            B: "DELETE removes rows (data) but keeps the structure; DROP removes the structure and data.",
            C: "They are synonyms.",
            D: "DELETE is DDL; DROP is DML."
        },
        answer: "B",
        source: "DDL vs DML"
    },
    {
        id: 128,
        category: "Chapter 4: SQL & DDL/DML",
        question: "Which SQL standard year introduced major relational features first (often cited as the first ANSI standard)?",
        options: {
            A: "1970",
            B: "1979",
            C: "1986",
            D: "2016"
        },
        answer: "C",
        source: "Slide 5"
    },
    {
        id: 129,
        category: "Chapter 4: SQL & DDL/DML",
        question: "Which data type would be best for storing the price of a product (e.g., 19.99)?",
        options: {
            A: "INTEGER",
            B: "DECIMAL / NUMERIC",
            C: "VARCHAR",
            D: "DATE"
        },
        answer: "B",
        source: "SQL Data Types"
    },
    {
        id: 130,
        category: "Chapter 4: SQL & DDL/DML",
        question: "What is the purpose of the CHECK constraint?",
        options: {
            A: "To verify that the data exists in another table.",
            B: "To ensure that all values in a column are unique.",
            C: "To ensure that values in a column satisfy a specific condition.",
            D: "To check if the table exists before creating it."
        },
        answer: "C",
        source: "Slide 17"
    },
    // Chapter 4: SQL DML (SELECT, VIEW)
    {
        id: 131,
        category: "Chapter 4: SQL SELECT & VIEW",
        question: "Which SQL clause is used to identify the table(s) needed to process a query?",
        options: {
            A: "SELECT",
            B: "WHERE",
            C: "FROM",
            D: "ORDER BY"
        },
        answer: "C",
        source: "Slide 3"
    },
    {
        id: 132,
        category: "Chapter 4: SQL SELECT & VIEW",
        question: "What is the purpose of the WHERE clause in a SELECT statement?",
        options: {
            A: "To select specific columns.",
            B: "To sort the results.",
            C: "To restrict the query to rows that meet specific conditions.",
            D: "To group rows based on values."
        },
        answer: "C",
        source: "Slide 3"
    },
    {
        id: 133,
        category: "Chapter 4: SQL SELECT & VIEW",
        question: "Which symbol is used in a SELECT statement to retrieve all columns from a table?",
        options: {
            A: "%",
            B: "*",
            C: "&",
            D: "#"
        },
        answer: "B",
        source: "Slide 6"
    },
    {
        id: 134,
        category: "Chapter 4: SQL SELECT & VIEW",
        question: "How are string (character) comparisons made in SQL?",
        options: {
            A: "Right-to-left alphabetic comparison.",
            B: "Based on string length.",
            C: "Left-to-right ASCII character comparison.",
            D: "Case-insensitive comparison by default only."
        },
        answer: "C",
        source: "Slide 8"
    },
    {
        id: 135,
        category: "Chapter 4: SQL SELECT & VIEW",
        question: "Which keyword is used to give an alternate name to a column or table in a SQL statement?",
        options: {
            A: "NAME",
            B: "ALIAS",
            C: "AS",
            D: "RENAME"
        },
        answer: "C",
        source: "Slide 11"
    },
    {
        id: 136,
        category: "Chapter 4: SQL SELECT & VIEW",
        question: "Which operator is used to check whether an attribute value is within a specific range?",
        options: {
            A: "IN",
            B: "LIKE",
            C: "BETWEEN",
            D: "EXISTS"
        },
        answer: "C",
        source: "Slide 14"
    },
    {
        id: 137,
        category: "Chapter 4: SQL SELECT & VIEW",
        question: "Which operator is used to check for character patterns using wildcards?",
        options: {
            A: "MATCH",
            B: "LIKE",
            C: "CONTAINS",
            D: "SEARCH"
        },
        answer: "B",
        source: "Slide 14"
    },
    {
        id: 138,
        category: "Chapter 4: SQL SELECT & VIEW",
        question: "In SQL, which logical operator allows you to check if a value matches any value within a list?",
        options: {
            A: "LIST",
            B: "EXISTS",
            C: "IN",
            D: "INCLUDE"
        },
        answer: "C",
        source: "Slide 14, 17"
    },
    {
        id: 139,
        category: "Chapter 4: SQL SELECT & VIEW",
        question: "What does the special operator IS NULL check for?",
        options: {
            A: "Values that are zero.",
            B: "Values that are empty strings.",
            C: "Values that are missing or undefined (null).",
            D: "Values that are negative."
        },
        answer: "C",
        source: "Slide 14, 16"
    },
    {
        id: 140,
        category: "Chapter 4: SQL SELECT & VIEW",
        question: "Which SQL clause is used to sort the result set?",
        options: {
            A: "SORT BY",
            B: "ORDER BY",
            C: "GROUP BY",
            D: "ARRANGE BY"
        },
        answer: "B",
        source: "Slide 20"
    },
    {
        id: 141,
        category: "Chapter 4: SQL SELECT & VIEW",
        question: "By default, in which order does ORDER BY sort the records?",
        options: {
            A: "Descending",
            B: "Ascending",
            C: "Random",
            D: "Insertion order"
        },
        answer: "B",
        source: "Slide 20"
    },
    {
        id: 142,
        category: "Chapter 4: SQL SELECT & VIEW",
        question: "Which SQL keyword is used to list only unique values and eliminate duplicate rows?",
        options: {
            A: "UNIQUE",
            B: "DISTINCT",
            C: "DIFFERENT",
            D: "SINGLE"
        },
        answer: "B",
        source: "Slide 21"
    },
    {
        id: 143,
        category: "Chapter 4: SQL SELECT & VIEW",
        question: "Which aggregate function returns the total sum of values in a column?",
        options: {
            A: "COUNT",
            B: "MAX",
            C: "SUM",
            D: "TOTAL"
        },
        answer: "C",
        source: "Slide 22"
    },
    {
        id: 144,
        category: "Chapter 4: SQL SELECT & VIEW",
        question: "The COUNT aggregate function is used to:",
        options: {
            A: "Calculate the average of values.",
            B: "Find the maximum value.",
            C: "Tally the number of non-null values in an attribute (or rows).",
            D: "Sum all values."
        },
        answer: "C",
        source: "Slide 22"
    },
    {
        id: 145,
        category: "Chapter 4: SQL SELECT & VIEW",
        question: "Which clause is commonly used with aggregate functions to group rows that have the same values?",
        options: {
            A: "ORDER BY",
            B: "GROUP BY",
            C: "WHERE",
            D: "HAVING"
        },
        answer: "B",
        source: "Slide 27"
    },
    {
        id: 146,
        category: "Chapter 4: SQL SELECT & VIEW",
        question: "The HAVING clause is specifically designed to:",
        options: {
            A: "Restrict rows before grouping.",
            B: "Restrict the output of a GROUP BY query (apply conditions to groups).",
            C: "Sort the grouped data.",
            D: "Join multiple tables."
        },
        answer: "B",
        source: "Slide 29"
    },
    {
        id: 147,
        category: "Chapter 4: SQL SELECT & VIEW",
        question: "Can you use an aggregate function (like COUNT or SUM) in a WHERE clause?",
        options: {
            A: "Yes, always.",
            B: "No, aggregate functions must be used in the HAVING clause when filtering groups.",
            C: "Yes, but only with subqueries.",
            D: "No, they can only be used in the ORDER BY clause."
        },
        answer: "B",
        source: "Slide 29"
    },
    {
        id: 148,
        category: "Chapter 4: SQL SELECT & VIEW",
        question: "What is a VIEW in SQL?",
        options: {
            A: "A physical table that stores data permanently.",
            B: "A virtual table based on a SELECT query.",
            C: "A backup of a table.",
            D: "A temporary table for calculations."
        },
        answer: "B",
        source: "Slide 31"
    },
    {
        id: 149,
        category: "Chapter 4: SQL SELECT & VIEW",
        question: "Which command is used to create a view?",
        options: {
            A: "MAKE VIEW",
            B: "CREATE VIEW",
            C: "NEW VIEW",
            D: "DEFINE VIEW"
        },
        answer: "B",
        source: "Slide 31"
    },
    {
        id: 150,
        category: "Chapter 4: SQL SELECT & VIEW",
        question: "Which command is used to remove a view from the database?",
        options: {
            A: "DELETE VIEW",
            B: "REMOVE VIEW",
            C: "DROP VIEW",
            D: "ERASE VIEW"
        },
        answer: "C",
        source: "Slide 31"
    },
    // Chapter 4: SQL Subqueries and Joins
    {
        id: 151,
        category: "Chapter 4: SQL Subqueries & Joins",
        question: "What is a Subquery in SQL?",
        options: {
            A: "A query that joins two tables.",
            B: "A query inside another query.",
            C: "A query that creates a new table.",
            D: "A query that deletes data."
        },
        answer: "B",
        source: "Slide 3"
    },
    {
        id: 152,
        category: "Chapter 4: SQL Subqueries & Joins",
        question: "A subquery is most commonly found in which clause of the outer query?",
        options: {
            A: "SELECT",
            B: "FROM",
            C: "WHERE",
            D: "GROUP BY"
        },
        answer: "C",
        source: "Slide 3"
    },
    {
        id: 153,
        category: "Chapter 4: SQL Subqueries & Joins",
        question: "Which of the following is NOT allowed in a standard subquery SELECT statement?",
        options: {
            A: "Aggregate functions (SUM, AVG)",
            B: "The keyword DISTINCT",
            C: "An ORDER BY phrase",
            D: "A WHERE clause"
        },
        answer: "C",
        source: "Slide 3"
    },
    {
        id: 154,
        category: "Chapter 4: SQL Subqueries & Joins",
        question: "A Noncorrelated (Self-contained) subquery:",
        options: {
            A: "Depends on values from the outer query.",
            B: "Executes once for each row returned by the outer query.",
            C: "Has no dependency on the outer query and executes once for the entire outer query.",
            D: "Cannot return a list of values."
        },
        answer: "C",
        source: "Slide 4"
    },
    {
        id: 155,
        category: "Chapter 4: SQL Subqueries & Joins",
        question: "A Correlated subquery:",
        options: {
            A: "Executes once for the entire outer query.",
            B: "Depends on values from the outer query and executes once for each row of the outer query.",
            C: "Is strictly forbidden in SQL.",
            D: "Must always return a single value."
        },
        answer: "B",
        source: "Slide 4"
    },
    {
        id: 156,
        category: "Chapter 4: SQL Subqueries & Joins",
        question: "Which operator is commonly used with Correlated Subqueries to check for the existence of rows?",
        options: {
            A: "IN",
            B: "EXISTS",
            C: "LIKE",
            D: "BETWEEN"
        },
        answer: "B",
        source: "Slide 4"
    },
    {
        id: 157,
        category: "Chapter 4: SQL Subqueries & Joins",
        question: "A Scalar Subquery returns:",
        options: {
            A: "A list of values (one column, multiple rows).",
            B: "A virtual table (multiple columns, multiple rows).",
            C: "A single value (one column, one row).",
            D: "No value."
        },
        answer: "C",
        source: "Slide 5, 10"
    },
    {
        id: 158,
        category: "Chapter 4: SQL Subqueries & Joins",
        question: "Which operators are used with Scalar Subqueries?",
        options: {
            A: "IN, ANY, ALL",
            B: "Comparison operators (=, >, <, >=, <=, <>)",
            C: "UNION, INTERSECT",
            D: "LIKE, IS NULL"
        },
        answer: "B",
        source: "Slide 10"
    },
    {
        id: 159,
        category: "Chapter 4: SQL Subqueries & Joins",
        question: "If a Scalar Subquery returns multiple values, what happens?",
        options: {
            A: "It selects the first value.",
            B: "It selects the maximum value.",
            C: "The DBMS generates an error.",
            D: "It automatically converts to a list."
        },
        answer: "C",
        source: "Slide 10"
    },
    {
        id: 160,
        category: "Chapter 4: SQL Subqueries & Joins",
        question: "Which operator is used with Multi-Valued Subqueries to check if a value matches any member in a list?",
        options: {
            A: "=",
            B: "IN",
            C: "LIKE",
            D: "IS"
        },
        answer: "B",
        source: "Slide 13"
    },
    {
        id: 161,
        category: "Chapter 4: SQL Subqueries & Joins",
        question: "The ALL operator in a subquery means:",
        options: {
            A: "Equal to any member in the list.",
            B: "The condition must be true for all values returned by the subquery.",
            C: "The condition must be true for at least one value.",
            D: "All rows from the table are returned."
        },
        answer: "B",
        source: "Slide 13"
    },
    {
        id: 162,
        category: "Chapter 4: SQL Subqueries & Joins",
        question: "What does the ANY operator do?",
        options: {
            A: "Returns rows that match all values in the list.",
            B: "Returns rows that match any value in the list returned by the subquery.",
            C: "Returns a random row.",
            D: "It is a synonym for IN."
        },
        answer: "B",
        source: "Slide 13"
    },
    {
        id: 163,
        category: "Chapter 4: SQL Subqueries & Joins",
        question: "Which type of Join returns rows when there is a match in both tables?",
        options: {
            A: "Left Outer Join",
            B: "Right Outer Join",
            C: "Inner Join",
            D: "Full Outer Join"
        },
        answer: "C",
        source: "Slide 22"
    },
    {
        id: 164,
        category: "Chapter 4: SQL Subqueries & Joins",
        question: "Which type of Join returns all rows from the left table, and the matched rows from the right table?",
        options: {
            A: "Inner Join",
            B: "Left Outer Join",
            C: "Right Outer Join",
            D: "Cross Join"
        },
        answer: "B",
        source: "Slide 25"
    },
    {
        id: 165,
        category: "Chapter 4: SQL Subqueries & Joins",
        question: "If there is no match in a Left Outer Join, the result from the right side will contain:",
        options: {
            A: "The previous row's value.",
            B: "Zeros.",
            C: "NULL.",
            D: "An error message."
        },
        answer: "C",
        source: "Slide 25"
    },
    {
        id: 166,
        category: "Chapter 4: SQL Subqueries & Joins",
        question: "A Self Join is:",
        options: {
            A: "A join between two different tables with the same name.",
            B: "A join in which a table is joined with itself.",
            C: "A join that combines all columns from two tables.",
            D: "Impossible in SQL."
        },
        answer: "B",
        source: "Slide 28"
    },
    {
        id: 167,
        category: "Chapter 4: SQL Subqueries & Joins",
        question: "Which join produces a Cartesian product (every row of one table combined with every row of the other)?",
        options: {
            A: "Natural Join",
            B: "Equi-Join",
            C: "Cross Join",
            D: "Outer Join"
        },
        answer: "C",
        source: "Slide 29"
    },
    {
        id: 168,
        category: "Chapter 4: SQL Subqueries & Joins",
        question: "The UNION set operator:",
        options: {
            A: "Returns common rows between two queries.",
            B: "Returns all rows from both queries and removes duplicates.",
            C: "Returns all rows including duplicates.",
            D: "Returns rows from the first query that are not in the second."
        },
        answer: "B",
        source: "Slide 32"
    },
    {
        id: 169,
        category: "Chapter 4: SQL Subqueries & Joins",
        question: "Which set operator returns only the rows that appear in both result sets (common rows)?",
        options: {
            A: "UNION",
            B: "UNION ALL",
            C: "INTERSECT",
            D: "EXCEPT (or MINUS)"
        },
        answer: "C",
        source: "Slide 32"
    },
    {
        id: 170,
        category: "Chapter 4: SQL Subqueries & Joins",
        question: "Which set operator returns rows from the first query that are not present in the second query?",
        options: {
            A: "UNION",
            B: "INTERSECT",
            C: "EXCEPT (or MINUS)",
            D: "CROSS JOIN"
        },
        answer: "C",
        source: "Slide 32"
    }
];

// Get all unique categories
function getMCQCategories() {
    const categories = [...new Set(mcqData.map(q => q.category))];
    return categories;
}

// Get questions by category
function getQuestionsByCategory(category) {
    if (category === "All") {
        return mcqData;
    }
    return mcqData.filter(q => q.category === category);
}


