const classnameUniter = (...classnames: string[]) => {
    let united = "";

    classnames.forEach(classname => {
        united += classname + " "
    });

    return united
}

export default classnameUniter