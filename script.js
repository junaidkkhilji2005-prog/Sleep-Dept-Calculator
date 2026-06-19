// Function to get sleep hours for a specific day
function getSleepHours(day) {
  day = day.toLowerCase();

  switch (day) {
    case 'monday':
      return Number(prompt('How many hours did you sleep on Monday?'));
    case 'tuesday':
      return Number(prompt('How many hours did you sleep on Tuesday?'));
    case 'wednesday':
      return Number(prompt('How many hours did you sleep on Wednesday?'));
    case 'thursday':
      return Number(prompt('How many hours did you sleep on Thursday?'));
    case 'friday':
      return Number(prompt('How many hours did you sleep on Friday?'));
    case 'saturday':
      return Number(prompt('How many hours did you sleep on Saturday?'));
    case 'sunday':
      return Number(prompt('How many hours did you sleep on Sunday?'));
    default:
      return 0;
  }
}

// Get total actual sleep hours
const getActualSleepHours = () =>
  getSleepHours('monday') +
  getSleepHours('tuesday') +
  getSleepHours('wednesday') +
  getSleepHours('thursday') +
  getSleepHours('friday') +
  getSleepHours('saturday') +
  getSleepHours('sunday');

// Get ideal sleep hours
function getIdealSleepHours(idealHoursPerNight) {
  return idealHoursPerNight * 7;
}

// Calculate sleep debt
function calculateSleepDebt() {
  const actualSleepHours = getActualSleepHours();

  const idealPerNight = Number(
    prompt('How many hours of sleep do you ideally need per night?')
  );

  const idealSleepHours = getIdealSleepHours(idealPerNight);

  console.log(`Actual Sleep Hours: ${actualSleepHours}`);
  console.log(`Ideal Sleep Hours: ${idealSleepHours}`);

  if (actualSleepHours === idealSleepHours) {
    console.log(
      `Perfect! You got exactly the right amount of sleep (${actualSleepHours} hours).`
    );
  } else if (actualSleepHours > idealSleepHours) {
    console.log(
      `You got ${
        actualSleepHours - idealSleepHours
      } hour(s) more sleep than needed.`
    );
  } else {
    console.log(
      `You should get some rest! You are ${
        idealSleepHours - actualSleepHours
      } hour(s) short of your ideal sleep.`
    );
  }
}

// Start the program
calculateSleepDebt();