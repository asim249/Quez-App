const question = [
    {
        'que' : 'Which of the following is Markup Language',
        'a' : 'HTML',
        'b' : 'CSS', 
        'c' : 'Javascript', 
        'd' : 'PHP', 
        'correct' : 'a'
    },
    {
        'que' : 'What year was javascript launched?',
        'a' : '1996',
        'b' : '1995', 
        'c' : '1994', 
        'd' : 'none of above', 
        'correct' : 'b'
    },
    {
        'que' : 'What does CSS stands for?',
        'a' : 'Hyper Text Markup Language',
        'b' : 'Cascading Style Sheet', 
        'c' : 'Json Object notation', 
        'd' : 'Asim', 
        'correct' : 'b'
    },
    {
        'que': 'Which tag is used to include JavaScript in HTML?',
        'a': '<script>',
        'b': '<js>',
        'c': '<javascript>',
        'd': '<link>',
        'correct': 'a'
    },
    {
        'que': 'What is the correct syntax to declare a variable in JavaScript?',
        'a': 'let x = 5;',
        'b': 'variable x = 5;',
        'c': 'v x = 5;',
        'd': 'x := 5;',
        'correct': 'a'
    },
    {
        'que': 'Which method is used to write on the browser console?',
        'a': 'console.log()',
        'b': 'console.write()',
        'c': 'log.console()',
        'd': 'write.console()',
        'correct': 'a'
    },
    {
        'que': 'What does HTML stand for?',
        'a': 'Hyper Trainer Marking Language',
        'b': 'Hyper Text Marketing Language',
        'c': 'Hyper Text Markup Language',
        'd': 'High Text Markup Language',
        'correct': 'c'
    },
    {
        'que': 'Which company developed JavaScript?',
        'a': 'Microsoft',
        'b': 'Netscape',
        'c': 'Google',
        'd': 'Oracle',
        'correct': 'b'
    },
    {
    'que': 'Which CSS property is used to change the text color?',
    'a': 'text-color',
    'b': 'font-color',
    'c': 'color',
    'd': 'background-color',
    'correct': 'c'
},
{
    'que': 'Which HTML attribute is used to define inline styles?',
    'a': 'style',
    'b': 'css',
    'c': 'class',
    'd': 'font',
    'correct': 'a'
},
{
    'que': 'What does DOM stand for in JavaScript?',
    'a': 'Document Object Model',
    'b': 'Data Object Method',
    'c': 'Digital Ordinance Model',
    'd': 'Document Oriented Method',
    'correct': 'a'
},
{
    'que': 'Which of the following is a JavaScript data type?',
    'a': 'Number',
    'b': 'String',
    'c': 'Boolean',
    'd': 'All of the above',
    'correct': 'd'
},
{
    'que': 'Which symbol is used for single-line comments in JavaScript?',
    'a': '//',
    'b': '/*',
    'c': '<!--',
    'd': '**',
    'correct': 'a'
},
{
    'que': 'What is the default position value in CSS?',
    'a': 'absolute',
    'b': 'relative',
    'c': 'fixed',
    'd': 'static',
    'correct': 'd'
},
{
    'que': 'In JavaScript, which keyword is used to create a constant?',
    'a': 'let',
    'b': 'var',
    'c': 'const',
    'd': 'define',
    'correct': 'c'
},
{
    'que': 'Which HTML tag is used to make text bold?',
    'a': '<i>',
    'b': '<strong>',
    'c': '<em>',
    'd': '<span>',
    'correct': 'b'
}

// Add more Questions here

];


    let index = 0;
    let total = question.length;
    let right = 0, 
        wrong = 0;
    const quesBox = document.getElementById("quesBox");
    const optionInput = document.querySelectorAll('.Option') 
    const loadQuestion = () => {
        if(index === total){
            return endQuiz();
        }
        reset();
        const data = question[index];
        quesBox.innerText = `${index+1}) ${data.que}`
        optionInput[0].nextElementSibling.innerText = data.a;
        optionInput[1].nextElementSibling.innerText = data.b;
        optionInput[2].nextElementSibling.innerText = data.c;
        optionInput[3].nextElementSibling.innerText = data.d;


        console.log(data)
    }

    const submitQuiz = () => {
        const data = question[index];
        const ans = getAnswer();
        if(ans === data.correct){
            right++;
        }else{
            wrong++;
        }
        index++;
        loadQuestion();
        return;
    }
    const getAnswer = () => {
        let answer;
        optionInput.forEach(
            (input) => {
                if(input.checked){
                    answer = input.value;
                }
            }
        )
        return answer
    }
    const reset = () => {
        optionInput.forEach(
            (input) => {
                input.checked = false;
            }
        )
    }

    const endQuiz = () => {
        document.getElementById("box").innerHTML = `
        <h3>Thank You for playing the quiz</h3>

        <h2>${right} / ${total} are correct</h2>
        `
    }  

    loadQuestion()






