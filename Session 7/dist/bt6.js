"use strict";
var CUserStatus;
(function (CUserStatus) {
    CUserStatus["ACTIVE"] = "ACTIVE";
    CUserStatus["BANNED"] = "BANNED";
})(CUserStatus || (CUserStatus = {}));
class CAccount {
    constructor(id, userName, password, isLogin, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }
    login() {
        this.isLogin = true;
    }
    logout() {
        if (this.isLogin) {
            this.isLogin = false;
            console.log("Đã đăng xuất thành công");
        }
    }
}
class CuserAcc extends CAccount {
    constructor(id, userName, password, isLogin, role, status) {
        super(id, userName, password, isLogin, role);
        this.status = status;
    }
    login() {
        if (this.status === CUserStatus.ACTIVE) {
            this.isLogin = true;
        }
        else if (this.status === CUserStatus.BANNED) {
            console.log("Tài khoản của ban đã bị khoá");
        }
    }
}
class adminAcc extends CAccount {
    constructor(id, userName, password, isLogin, role, status) {
        super(id, userName, password, isLogin, role);
    }
    banUser(id, users) {
        const user = users.find(user => user.id === id);
        if (user) {
            user.status = CUserStatus.BANNED;
            console.log(`Tài khoản với ID ${id} đã bị khoá`);
        }
        else {
            console.log("Không tìm thấy tài khoản để khoá");
        }
    }
}
const CAccount1 = new CuserAcc(1, "acsu345", "123456789", true, "admin", CUserStatus.ACTIVE);
const CAccount2 = new CuserAcc(2, "gangover", "8374932-04", false, "user", CUserStatus.BANNED);
const CAccount3 = new adminAcc(3, "adminUser", "adminPass", false, "admin", "ACTIVE");
const users = [CAccount1, CAccount2];
CAccount1.login();
CAccount2.login();
CAccount3.banUser(1, users);
CAccount1.logout();
CAccount2.login();
