const yearElement = document.querySelector('#year')
const monthElement = document.querySelector('#month')
const dayElement = document.querySelector('#day')
const hourElement = document.querySelector('#hour')
const minuteElement = document.querySelector('#minute')
const secondElement = document.querySelector('#second')

const halleyComing = new Date('2061-07-28T00:00:00Z')

function countdown() {
  if (
    !yearElement ||
    !monthElement ||
    !dayElement ||
    !hourElement ||
    !minuteElement ||
    !secondElement
  ) {
    return
  }

  const { years, months, days, hours, minutes, seconds } = getTimeDifference()

  yearElement.textContent = formatTime(years)
  monthElement.textContent = formatTime(months)
  dayElement.textContent = formatTime(days)
  hourElement.textContent = formatTime(hours)
  minuteElement.textContent = formatTime(minutes)
  secondElement.textContent = formatTime(seconds)
}

function formatTime(value) {
  return value.toString().padStart(2, '0')
}

function getTimeDifference() {
  const now = new Date()

  if (now >= halleyComing) {
    return {
      years: 0,
      months: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    }
  }

  let years = halleyComing.getUTCFullYear() - now.getUTCFullYear()
  let months = halleyComing.getUTCMonth() - now.getUTCMonth()
  let days = halleyComing.getUTCDate() - now.getUTCDate()
  let hours = halleyComing.getUTCHours() - now.getUTCHours()
  let minutes = halleyComing.getUTCMinutes() - now.getUTCMinutes()
  let seconds = halleyComing.getUTCSeconds() - now.getUTCSeconds()

  if (seconds < 0) {
    seconds += 60
    minutes -= 1
  }

  if (minutes < 0) {
    minutes += 60
    hours -= 1
  }

  if (hours < 0) {
    hours += 24
    days -= 1
  }

  if (days < 0) {
    const previousMonthDate = new Date(
      Date.UTC(halleyComing.getUTCFullYear(), halleyComing.getUTCMonth(), 0)
    )

    days += previousMonthDate.getUTCDate()
    months -= 1
  }

  if (months < 0) {
    months += 12
    years -= 1
  }

  return { years, months, days, hours, minutes, seconds }
}

countdown()
setInterval(countdown, 1000)
