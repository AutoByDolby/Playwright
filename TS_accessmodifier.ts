//Access Modifiers:
/*In ts, access modifiers are used to control where a class property or method can be accessed.
There are three main access modifiers:
public, private and protected.
public:
public members can be accessed anywhere. It is the default modifier.
private:
It can be accessed only inside the same class.
protected:
It can be accessed -
inside the parent class and inside the child class.

*/
console.log("*******Public*************")

class Student
{
    public name:string = "dolby"
    public display():void
    {
        console.log("my name is ",this.name)
    }

}
let st = new Student()
st.display()
console.log(st.name)

console.log("*******Privat access*************")

class Bank
{
    private balance:number = 12000;
    showbalance():void
    {
        console.log("my account balance is ",this.balance)
    }
}
let bnk = new Bank()
bnk.showbalance()
//console.log(bnk.balance)    // not possible since private

console.log("*********************protected access****************************")
class Animals
{
    protected name:string="puppy"
    displayName():void
    {
        console.log("animal name is ",this.name)
    }
}

class Dog extends Animals
{
    showName():void
    {
        console.log(this.name)

    }
}
let dg = new Dog()
dg.showName()
