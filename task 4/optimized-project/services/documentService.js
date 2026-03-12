
class DocumentService{

    constructor(){
        this.content = ""
    }

    update(newContent){
        this.content = newContent
    }

    get(){
        return this.content
    }

}

module.exports = new DocumentService()
