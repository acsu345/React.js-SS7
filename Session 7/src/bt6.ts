enum CUserStatus{
    ACTIVE = "ACTIVE",
    BANNED = "BANNED"
}
class CAccount {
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
class CuserAcc extends CAccount{
    status: CUserStatus
    constructor(id: number, userName: string, password: string, isLogin: boolean, role: string, status : CUserStatus){
        super(id, userName, password, isLogin, role)
        this.status = status;
    }
    login():void{
        if(this.status ===CUserStatus.ACTIVE ){
            this.isLogin = true
        }else if(this.status === CUserStatus.BANNED){
            console.log("Tài khoản của ban đã bị khoá");
        }
    }
}
class adminAcc extends CAccount{
    constructor(id: number, userName: string, password: string, isLogin: boolean, role: string, status : string){
        super(id, userName, password, isLogin, role)
    }
    banUser(id: number,users : CuserAcc[]):void{
        const user = users.find(user => user.id === id);
        if(user){
            user.status = CUserStatus.BANNED;
            console.log(`Tài khoản với ID ${id} đã bị khoá`);
        }else{
            console.log("Không tìm thấy tài khoản để khoá");
        }
    }
}
const CAccount1 = new CuserAcc(1, "acsu345", "123456789", true, "admin", CUserStatus.ACTIVE);
const CAccount2 = new CuserAcc(2, "gangover", "8374932-04", false, "user", CUserStatus.BANNED);
const CAccount3 = new adminAcc(3, "adminUser", "adminPass", false, "admin", "ACTIVE");
const users: CuserAcc[] = [CAccount1, CAccount2];
CAccount1.login();
CAccount2.login();
CAccount3.banUser(1,users);
CAccount1.logout();
CAccount2.login();