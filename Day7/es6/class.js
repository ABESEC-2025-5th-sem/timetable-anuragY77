const stydent1 = {
    name: "John",
    branch : "CSE-DS",
    section : "C"
    }
    const stydent2 = {
        rollNo : 101,
        name: "Doe",
        branch : "CSE-DS",
        section : "C"
        }
        console.log("object student1:",stydent1);
        console.log("object student2:",stydent2);

        class Student{
            constructor(rollNo,name,branch,section){
                this.rollNo = rollNo;
                this.name = name;
                this.branch = branch;
                this.section = section;
            }       
        }
        const student1 = new Student(3,"John","CSE-DS","C");
        console.log(student3);
        