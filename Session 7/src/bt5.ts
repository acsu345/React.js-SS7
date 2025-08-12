enum UserStatus{
    ACTIVE = "ACTIVE",
    BANNED = "BANNED"
}
class Account {
    id :number
    userName: string
    password: string
    isLogin: boolean
    role: string
    constructor(id: number, userName: string, password:string, isLogin: boolean, role: string){
        this.id = id
        this.userName = userName
        this.password = password
        this.isLogin = false
        this.role = role
    }
    login():void{
        this.isLogin = true
    }
    logout():void{
        if(this.isLogin){
            this.isLogin = false
            console.log("Đã đăng xuất thành công");
        }
    }
}
class userAcc extends Account{
    status: string
    constructor(id: number, userName: string, password: string, isLogin: boolean, role: string, status : string){
        super(id, userName, password, isLogin, role)
        this.status = status;
    }
    login():void{
        if(this.status ===UserStatus.ACTIVE ){
            this.isLogin = true
        }else if(this.status === UserStatus.BANNED){
            console.log("Tài khoản của ban đã bị khoá");
        }
    }
}
const account1 = new userAcc(1, "acsu345", "123456789", true, "admin", "ACTIVE");
const account2 = new userAcc(2, "gangover", "8374932-04", false, "user", "BANNED");
