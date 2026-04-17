let inventory = [];

class Start extends Scene {
    create() {
        this.engine.setTitle(this.engine.storyData.Title); 
        this.engine.addChoice("Begin the story");
    }
    handleChoice() {
        this.engine.gotoScene(Location, this.engine.storyData.InitialLocation); 
    }
}

class Location extends Scene {
    create(key) {
        let locationData = this.engine.storyData.Locations[key];
        this.engine.show(locationData.Body);
        if(inventory.includes("Key") && key == "Door 3") {
            locationData.Choices.push({"Text": "Unlock the door", "Target": "The relic room"});
        }
        if(inventory.includes("Scrap") && key == "The relic room") {
            locationData.Choices.push({"Text": "Switch the idol with wood scrap", "Target": "Trap disarmed"});
        }
        if(inventory.includes("Lever") && key == "Run") {
            locationData.Choices.push({"Text": "Try the door", "Target": "Win"});
        }
        if(!inventory.includes("Lever") && key == "Run") {
            locationData.Choices.push({"Text": "Try the door", "Target": "Locked2"});
        }
        if(locationData.Choices && locationData.Choices.length > 0) { 
            for(let choice of locationData.Choices) {
                this.engine.addChoice(choice.Text,choice); 
            }
        } else {
            this.engine.addChoice("The end.")
        }
    }

    handleChoice(choice) {
        if(choice) {
            this.engine.show("&gt; "+choice.Text);
            this.engine.gotoScene(Location, choice.Target);
            if(choice.Item) {
                inventory.push(choice.Item);
            }
        } else {
            this.engine.gotoScene(End);
        }
    }
}

class End extends Scene {
    create() {
        this.engine.show("<hr>");
        this.engine.show(this.engine.storyData.Credits);
    }
}

Engine.load(Start, 'myStory.json');