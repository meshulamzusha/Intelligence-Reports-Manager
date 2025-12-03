import {question} from 'readline-sync';

export function questionFactory(message) {
    return () => {
        const userInput = question(message + ': ');
        return userInput;
    }
}

export const choiceUserInput = questionFactory("Choose");

const reportIdUserInput = questionFactory("Enter the report ID (if you do not enter one, an ID will be automatically generated)")

const terroristNameUserInput = questionFactory("Enter the name of the terrorist the report is about (if you don't enter the name, it will be Muhammad)")

const terroristWeaponsUserInput = questionFactory("Enter a list of weapons the terrorist has (x, y, z)")

const reportTextUserInput = questionFactory("Enter the report content (free text)")


export function handleNewReportChoice() {
    return {
        id: reportIdUserInput(),
        terroristName: terroristNameUserInput(),
        weapons: terroristWeaponsUserInput().split(', '),
        text: reportTextUserInput()
    }
}