// 题库数据 - 按难度分级
const questionBank = {
    // 简单模式题目
    easy: [
        {
            question: "以下哪个是JavaScript的正确数据类型？",
            options: ["Integer", "Float", "String", "Double"],
            answer: 2,
            explanation: "JavaScript中没有Integer、Float、Double这些数据类型，String是JavaScript的基本数据类型之一，用于表示文本字符串。"
        },
        {
            question: "HTML中，哪个标签用于定义表格？",
            options: ["<table>", "<tr>", "<td>", "<th>"],
            answer: 0,
            explanation: "<table>标签用于定义HTML表格，<tr>定义表格行，<td>定义单元格，<th>定义表头单元格。"
        },
        {
            question: "CSS中，哪个属性用于设置元素的宽度？",
            options: ["height", "width", "size", "length"],
            answer: 1,
            explanation: "width属性用于设置元素的宽度，height用于设置高度，CSS中没有size和length作为尺寸属性。"
        },
        {
            question: "在Python中，以下哪个是正确的注释方式？",
            options: ["// 注释", "/* 注释 */", "# 注释", "-- 注释"],
            answer: 2,
            explanation: "Python使用#进行单行注释，//和/* */是JavaScript/C++的注释方式，--是SQL的注释方式。"
        },
        {
            question: "HTTP状态码200表示什么？",
            options: ["服务器错误", "未找到", "成功", "重定向"],
            answer: 2,
            explanation: "HTTP状态码200表示请求成功，404表示未找到，500表示服务器错误，3xx表示重定向。"
        },
        {
            question: "以下哪个是计算机的基本组成部分？",
            options: ["键盘", "鼠标", "CPU", "显示器"],
            answer: 2,
            explanation: "CPU（中央处理器）是计算机的核心组成部分，负责执行指令和处理数据，其他选项都是外部设备。"
        },
        {
            question: "二进制数1010转换为十进制是多少？",
            options: ["8", "10", "12", "14"],
            answer: 1,
            explanation: "二进制1010 = 1×8 + 0×4 + 1×2 + 0×1 = 10"
        },
        {
            question: "以下哪个是操作系统？",
            options: ["Word", "Excel", "Windows", "Photoshop"],
            answer: 2,
            explanation: "Windows是微软公司开发的操作系统，其他选项都是应用程序软件。"
        },
        {
            question: "IP地址通常由几组数字组成？",
            options: ["2组", "3组", "4组", "5组"],
            answer: 2,
            explanation: "IPv4地址由4组数字组成，每组0-255，例如：192.168.1.1"
        },
        {
            question: "以下哪个是常见的网络协议？",
            options: ["USB", "HDMI", "HTTP", "VGA"],
            answer: 2,
            explanation: "HTTP是超文本传输协议，用于网页数据传输，其他选项都是硬件接口标准。"
        }
    ],

    // 中等模式题目
    medium: [
        {
            question: "以下哪个不是CSS盒子模型的组成部分？",
            options: ["margin", "padding", "content", "border-radius"],
            answer: 3,
            explanation: "CSS盒子模型包括content（内容）、padding（内边距）、border（边框）和margin（外边距），border-radius是用于设置圆角的属性。"
        },
        {
            question: "JavaScript中，以下哪个方法用于添加数组元素到末尾？",
            options: ["push()", "pop()", "shift()", "unshift()"],
            answer: 0,
            explanation: "push()方法向数组末尾添加一个或多个元素，pop()删除末尾元素，shift()删除开头元素，unshift()向开头添加元素。"
        },
        {
            question: "HTML中，哪个标签用于定义无序列表？",
            options: ["<ol>", "<ul>", "<li>", "<dl>"],
            answer: 1,
            explanation: "<ul>定义无序列表（unordered list），<ol>定义有序列表（ordered list），<li>是列表项，<dl>是定义列表。"
        },
        {
            question: "CSS中，哪个属性用于设置元素的背景颜色？",
            options: ["color", "background", "bgcolor", "background-color"],
            answer: 3,
            explanation: "background-color是CSS标准属性用于设置背景颜色，background是复合属性，color设置文字颜色，bgcolor是HTML属性已废弃。"
        },
        {
            question: "以下哪个是Python的关键字？",
            options: ["function", "def", "var", "const"],
            answer: 1,
            explanation: "def是Python中定义函数的关键字，function是JavaScript的函数声明关键字，var和const是JavaScript的变量声明关键字。"
        },
        {
            question: "在HTML中，哪个属性用于指定表单提交的URL？",
            options: ["action", "method", "target", "enctype"],
            answer: 0,
            explanation: "action属性指定表单数据提交的目标URL，method指定HTTP方法，target指定打开方式，enctype指定编码类型。"
        },
        {
            question: "JavaScript中，typeof null的返回值是什么？",
            options: ["'null'", "'undefined'", "'object'", "'number'"],
            answer: 2,
            explanation: "这是JavaScript的一个历史遗留bug，typeof null返回'object'，尽管null不是真正的对象。"
        },
        {
            question: "CSS选择器中，哪个用于选择具有特定属性的元素？",
            options: [".class", "#id", "[attribute]", "element"],
            answer: 2,
            explanation: "[attribute]是属性选择器，用于选择具有特定属性的元素，.class是类选择器，#id是ID选择器。"
        },
        {
            question: "HTTP方法中，哪个用于向服务器发送数据创建新资源？",
            options: ["GET", "POST", "PUT", "DELETE"],
            answer: 1,
            explanation: "POST方法通常用于创建新资源，GET用于获取资源，PUT用于更新现有资源，DELETE用于删除资源。"
        },
        {
            question: "Python中，哪个关键字用于定义类？",
            options: ["class", "def", "object", "struct"],
            answer: 0,
            explanation: "class关键字用于定义类，def用于定义函数，object是Python中所有类的基类，struct是C语言的结构体关键字。"
        }
    ],

    // 困难模式题目
    hard: [
        {
            question: "JavaScript中，以下哪个方法不会修改原数组？",
            options: ["splice()", "sort()", "map()", "reverse()"],
            answer: 2,
            explanation: "map()方法返回一个新数组，不会修改原数组；splice()、sort()、reverse()都会直接修改原数组。"
        },
        {
            question: "CSS中，position:absolute的元素相对于哪个元素定位？",
            options: ["总是相对于body", "相对于最近的定位祖先元素", "相对于父元素", "相对于viewport"],
            answer: 1,
            explanation: "position:absolute的元素相对于最近的非static定位的祖先元素定位，如果没有则相对于viewport。"
        },
        {
            question: "在Python中，__init__方法的作用是什么？",
            options: ["定义类", "创建对象", "初始化对象属性", "销毁对象"],
            answer: 2,
            explanation: "__init__是构造方法，在创建对象时自动调用，用于初始化对象的属性。"
        },
        {
            question: "HTML5中，哪个API用于在客户端存储数据？",
            options: ["Web Storage", "XMLHttpRequest", "Canvas", "WebSocket"],
            answer: 0,
            explanation: "Web Storage（localStorage和sessionStorage）用于在客户端存储数据，XMLHttpRequest用于发送HTTP请求。"
        },
        {
            question: "以下哪个CSS属性会触发重排（reflow）？",
            options: ["color", "background-color", "width", "opacity"],
            answer: 2,
            explanation: "修改width会改变元素布局，触发重排；color和background-color只影响绘制，opacity在某些情况下只触发重绘。"
        },
        {
            question: "JavaScript中，Promise的三种状态不包括以下哪个？",
            options: ["pending", "fulfilled", "rejected", "completed"],
            answer: 3,
            explanation: "Promise有三种状态：pending（等待中）、fulfilled（已成功）、rejected（已失败），没有completed状态。"
        },
        {
            question: "在TCP/IP协议栈中，HTTP协议工作在哪个层？",
            options: ["网络层", "传输层", "应用层", "数据链路层"],
            answer: 2,
            explanation: "HTTP是应用层协议，工作在TCP/IP协议栈的最高层，负责处理应用程序之间的通信。"
        },
        {
            question: "CSS中，flex-wrap: wrap的作用是什么？",
            options: ["水平排列", "垂直排列", "换行显示", "反向排列"],
            answer: 2,
            explanation: "flex-wrap: wrap使flex容器中的项目在一行放不下时自动换行显示。"
        },
        {
            question: "Python中，装饰器（decorator）的作用是什么？",
            options: ["定义类", "修改函数行为", "创建对象", "处理异常"],
            answer: 1,
            explanation: "装饰器是一种特殊的函数，可以在不修改原函数代码的情况下增强或修改函数的行为。"
        },
        {
            question: "以下哪个不是JavaScript的宏任务（macrotask）？",
            options: ["setTimeout", "setInterval", "Promise.then", "requestAnimationFrame"],
            answer: 2,
            explanation: "Promise.then属于微任务（microtask），setTimeout、setInterval、requestAnimationFrame都是宏任务。"
        }
    ]
};