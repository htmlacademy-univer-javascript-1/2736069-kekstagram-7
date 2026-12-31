const MINUTES_IN_HOUR = 60;

const checkStringLength = (string, maxLength) => string.length <= maxLength;

const isPalindrome = (string) => {
  const normalizedString = string.replace(/ /g, '').toLowerCase();
  let reversedString = '';

  for (let i = normalizedString.length - 1; i >= 0; i -= 1) {
    reversedString += normalizedString[i];
  }

  return normalizedString === reversedString;
};

const extractNumber = (value) => {
  const text = value.toString();
  let result = '';

  for (let i = 0; i < text.length; i += 1) {
    if (!Number.isNaN(parseInt(text[i], 10))) {
      result += text[i];
    }
  }

  return parseInt(result, 10);
};

const convertTimeToMinutes = (time) => {
  const [hours, minutes] = time.split(':').map((part) => parseInt(part, 10));
  return hours * MINUTES_IN_HOUR + minutes;
};

const isMeetingWithinWorkday = (workStart, workEnd, meetingStart, duration) => {
  const workStartMinutes = convertTimeToMinutes(workStart);
  const workEndMinutes = convertTimeToMinutes(workEnd);
  const meetingStartMinutes = convertTimeToMinutes(meetingStart);
  const meetingEndMinutes = meetingStartMinutes + duration;

  return meetingStartMinutes >= workStartMinutes && meetingEndMinutes <= workEndMinutes;
};

checkStringLength('проверяемая строка', 20);
checkStringLength('проверяемая строка', 18);
checkStringLength('проверяемая строка', 10);

isPalindrome('топот');
isPalindrome('ДовОд');
isPalindrome('Кекс');
isPalindrome('Лёша на полке клопа нашёл ');

extractNumber('2023 год');
extractNumber('ECMAScript 2022');
extractNumber('1 кефир, 0.5 батона');
extractNumber('агент 007');
extractNumber('а я томат');
extractNumber(2023);
extractNumber(-1);
extractNumber(1.5);

isMeetingWithinWorkday('08:00', '17:30', '14:00', 90);
isMeetingWithinWorkday('8:0', '10:0', '8:0', 120);
isMeetingWithinWorkday('08:00', '14:30', '14:00', 90);
isMeetingWithinWorkday('14:00', '17:30', '08:0', 90);
isMeetingWithinWorkday('8:00', '17:30', '08:00', 900);
