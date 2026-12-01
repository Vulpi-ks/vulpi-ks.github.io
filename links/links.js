  // адвент виден по умолчанию; скрипт прячет его вне периода 25 ноября – 10 января
  (function(){var d=new Date(),m=d.getMonth()+1,day=d.getDate();
    var on=(m===11&&day>=25)||m===12||(m===1&&day<=10)||location.hash==="#advent";
    if(!on)document.getElementById("adv").hidden=true;})();
