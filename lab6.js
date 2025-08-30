//! Rectangle
function Rectangle(width, height) {
	this.width = width
	this.height = height
}
Rectangle.prototype.getArea = function() {
	return this.width * this.height
}
Rectangle.isSquare = function(rect) {
	return rect.width === rect.height
}



//! Bank Account
function BankAccount(accountNumber, balance) {
	this.accountNumber = accountNumber
	this.balance = balance
}

Object.defineProperty(BankAccount.prototype, "accountNumber", {
	get() { return this.accountNumber },
	set(val) { this.accountNumber = val }
})

Object.defineProperty(BankAccount.prototype, "balance", {
	get() { return this.balance },
	set(val) { this.balance = val }
})

BankAccount.prototype.deposit = function(amount) {
	if (amount > 0) {
		this.balance += amount
		return true
	}
	return false
}

BankAccount.transferFunds = function(fromAccount, toAccount, amount) {
	if (amount > 0 && fromAccount.balance >= amount) {
		fromAccount.balance -= amount
		toAccount.balance += amount
		return true
	}
	return false
}