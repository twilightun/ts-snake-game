class Food{
    //定义一个属性表示食物所对应的元素
    element: HTMLElement;
    constructor(){
        //获取页面中的food元素，并将其赋值给element属性
        this.element = document.getElementById('food')!;
        this.change();
    }
    get X(){
        return this.element.offsetLeft;
    }
    get Y(){
        return this.element.offsetTop;
    }
    change(){
        //生成一个随机的位置
        let top = Math.round(Math.random() * 29) * 10;
        let left = Math.round(Math.random() * 29) * 10;

        this.element.style.left = left + 'px';
        this.element.style.top = top + 'px';
    }
}
export default Food;