export const countries: { name: string; dial: string }[] = [
  ["Bangladesh", "+880"], ["India", "+91"], ["Pakistan", "+92"], ["Sri Lanka", "+94"], ["Nepal", "+977"], ["China", "+86"], ["Vietnam", "+84"],
  ["Indonesia", "+62"], ["Malaysia", "+60"], ["Singapore", "+65"], ["Thailand", "+66"], ["Cambodia", "+855"], ["Myanmar", "+95"], ["Japan", "+81"],
  ["South Korea", "+82"], ["Turkey", "+90"], ["Egypt", "+20"], ["United Arab Emirates", "+971"], ["Saudi Arabia", "+966"], ["Qatar", "+974"],
  ["Ethiopia", "+251"], ["Kenya", "+254"], ["South Africa", "+27"], ["Italy", "+39"], ["Germany", "+49"], ["France", "+33"], ["Spain", "+34"],
  ["Portugal", "+351"], ["United Kingdom", "+44"], ["Netherlands", "+31"], ["Poland", "+48"], ["United States", "+1"], ["Canada", "+1"],
  ["Brazil", "+55"], ["Mexico", "+52"], ["Australia", "+61"], ["Other", "+"],
].map(([name, dial]) => ({ name, dial }));
