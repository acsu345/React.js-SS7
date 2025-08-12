"use strict";
var UserStatus;
(function (UserStatus) {
    UserStatus["ACTIVE"] = "ACTIVE";
    UserStatus["BANNED"] = "BANNED";
})(UserStatus || (UserStatus = {}));
class Account {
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
class userAcc extends Account {
    constructor(id, userName, password, isLogin, role, status) {
        super(id, userName, password, isLogin, role);
        this.status = status;
    }
    login() {
        if (this.status === UserStatus.ACTIVE) {
            this.isLogin = true;
        }
        else if (this.status === UserStatus.BANNED) {
            console.log("Tài khoản của ban đã bị khoá");
        }
    }
}
const account1 = new userAcc(1, "acsu345", "123456789", true, "admin", "ACTIVE");
const account2 = new userAcc(2, "gangover", "8374932-04", false, "user", "BANNED");
